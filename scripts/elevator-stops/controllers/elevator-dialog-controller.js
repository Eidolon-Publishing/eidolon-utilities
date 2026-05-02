import { PROMPT_MODES } from "../core/constants.js";

export async function chooseElevatorStop({
	token,
	originStop,
	stops,
	promptMode = PROMPT_MODES.AUTO,
	dialogClass = globalThis.Dialog,
	confirmDialog,
	i18n = globalThis.game?.i18n,
} = {}) {
	if (!Array.isArray(stops) || stops.length === 0) return null;
	if (stops.length === 1 && promptMode === PROMPT_MODES.AUTO) return stops[0];

	if (stops.length === 1 && promptMode !== PROMPT_MODES.PICKER) {
		const confirmed = await confirmElevatorStop({
			token,
			originStop,
			stop: stops[0],
			confirmDialog,
			i18n,
		});
		return confirmed ? stops[0] : null;
	}

	return pickElevatorStop({
		token,
		originStop,
		stops,
		dialogClass,
		i18n,
	});
}

async function confirmElevatorStop({ token, originStop, stop, confirmDialog, i18n }) {
	const confirm = confirmDialog ?? globalThis.foundry?.applications?.api?.DialogV2?.confirm;
	if (typeof confirm !== "function") return true;

	const elevatorName = stop.elevatorName || originStop?.elevatorName || localize(i18n, "EIDUTIL.elevatorStop.DefaultElevatorName", "Elevator");
	const content = localizeFormat(i18n, "EIDUTIL.TYPES.elevatorStop.Confirm", {
		token: token?.name ?? localize(i18n, "EIDUTIL.elevatorStop.TokenFallback", "Token"),
		elevator: elevatorName,
		stop: stop.stopLabel,
		scene: stop.scene?.name ?? "",
	}, `Send ${token?.name ?? "token"} to ${stop.stopLabel}?`);

	return confirm({
		window: { title: elevatorName },
		content: `<p>${escapeHtml(content)}</p>`,
		rejectClose: false,
	});
}

function pickElevatorStop({ token, originStop, stops, dialogClass, i18n }) {
	if (typeof dialogClass !== "function") return Promise.resolve(null);

	const elevatorName = originStop?.elevatorName || stops.find((stop) => stop.elevatorName)?.elevatorName || localize(i18n, "EIDUTIL.elevatorStop.DefaultElevatorName", "Elevator");
	const options = stops
		.map((stop, index) => {
			const label = stop.scene?.name && stop.scene.name !== stop.stopLabel
				? `${stop.stopLabel} — ${stop.scene.name}`
				: stop.stopLabel;
			return `<option value="${index}">${escapeHtml(label)}</option>`;
		})
		.join("");
	const prompt = localizeFormat(i18n, "EIDUTIL.TYPES.elevatorStop.PickerPrompt", {
		token: token?.name ?? localize(i18n, "EIDUTIL.elevatorStop.TokenFallback", "Token"),
		elevator: elevatorName,
	}, `Choose a destination for ${token?.name ?? "token"}.`);

	return new Promise((resolve) => {
		let settled = false;
		const complete = (value) => {
			if (settled) return;
			settled = true;
			resolve(value);
		};

		new dialogClass({
			title: elevatorName,
			content: `<form><p>${escapeHtml(prompt)}</p><div class="form-group"><label>${escapeHtml(localize(i18n, "EIDUTIL.TYPES.elevatorStop.FloorLabel", "Floor"))}</label><select name="stopIndex">${options}</select></div></form>`,
			buttons: {
				ok: {
					icon: '<i class="fa-solid fa-elevator"></i>',
					label: localize(i18n, "EIDUTIL.TYPES.elevatorStop.Go", "Go"),
					callback: (html) => {
						const root = html?.[0] ?? html;
						const rawIndex = root?.querySelector?.('[name="stopIndex"]')?.value;
						const index = Number(rawIndex);
						complete(Number.isInteger(index) ? stops[index] ?? null : null);
					},
				},
				cancel: {
					icon: '<i class="fa-solid fa-xmark"></i>',
					label: localize(i18n, "Cancel", "Cancel"),
					callback: () => complete(null),
				},
			},
			default: "ok",
			close: () => complete(null),
		}).render(true);
	});
}

function localize(i18n, key, fallback) {
	return i18n?.localize?.(key) ?? fallback;
}

function localizeFormat(i18n, key, data, fallback) {
	try {
		const formatted = i18n?.format?.(key, data);
		return formatted && formatted !== key ? formatted : fallback;
	} catch {
		return fallback;
	}
}

function escapeHtml(value) {
	return String(value ?? "")
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&#39;");
}
