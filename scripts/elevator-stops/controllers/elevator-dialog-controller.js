import { PROMPT_MODES } from "../core/constants.js";
import { chooseSelectOptionDialog } from "../../common/ui/select-option-dialog.js";

export async function chooseElevatorStop({
	token,
	originStop,
	stops,
	promptMode = PROMPT_MODES.AUTO,
	chooseOptionDialog = chooseSelectOptionDialog,
	confirmDialog,
	i18n = globalThis.game?.i18n,
} = {}) {
	if (!Array.isArray(stops) || stops.length === 0) return null;
	if (stops.length === 1 && promptMode === PROMPT_MODES.AUTO) return {
		stop: stops[0],
		panToToken: true,
	};

	if (stops.length === 1 && promptMode !== PROMPT_MODES.PICKER) {
		const confirmed = await confirmElevatorStop({
			token,
			originStop,
			stop: stops[0],
			confirmDialog,
			i18n,
		});
		return confirmed ? {
			stop: stops[0],
			panToToken: true,
		} : null;
	}

	return pickElevatorStop({
		token,
		originStop,
		stops,
		chooseOptionDialog,
		i18n,
	});
}

async function confirmElevatorStop({ token, originStop, stop, confirmDialog, i18n }) {
	const DialogV2 = globalThis.foundry?.applications?.api?.DialogV2;
	const confirm = confirmDialog ?? DialogV2?.confirm;
	if (typeof confirm !== "function") return true;

	const elevatorName = stop.elevatorName || originStop?.elevatorName || localize(i18n, "EIDUTIL.elevatorStop.DefaultElevatorName", "Elevator");
	const content = localizeFormat(i18n, "EIDUTIL.TYPES.elevatorStop.Confirm", {
		token: token?.name ?? localize(i18n, "EIDUTIL.elevatorStop.TokenFallback", "Token"),
		elevator: elevatorName,
		stop: stop.stopLabel,
		scene: stop.scene?.name ?? "",
	}, `Send ${token?.name ?? "token"} to ${stop.stopLabel}?`);

	return confirm.call(confirmDialog ? undefined : DialogV2, {
		window: { title: elevatorName },
		content: `<p>${escapeHtml(content)}</p>`,
		rejectClose: false,
	});
}

async function pickElevatorStop({ token, originStop, stops, chooseOptionDialog, i18n }) {
	const elevatorName = originStop?.elevatorName || stops.find((stop) => stop.elevatorName)?.elevatorName || localize(i18n, "EIDUTIL.elevatorStop.DefaultElevatorName", "Elevator");
	const prompt = localizeFormat(i18n, "EIDUTIL.TYPES.elevatorStop.PickerPrompt", {
		token: token?.name ?? localize(i18n, "EIDUTIL.elevatorStop.TokenFallback", "Token"),
		elevator: elevatorName,
	}, `Choose a destination for ${token?.name ?? "token"}.`);

	const choice = await chooseOptionDialog({
		title: elevatorName,
		prompt,
		fieldLabel: localize(i18n, "EIDUTIL.TYPES.elevatorStop.FloorLabel", "Floor"),
		options: stops.map((stop) => ({
			label: stop.scene?.name && stop.scene.name !== stop.stopLabel
				? `${stop.stopLabel} — ${stop.scene.name}`
				: stop.stopLabel,
			value: stop,
		})),
		checkboxes: [{
			name: "panToToken",
			label: localize(i18n, "EIDUTIL.TYPES.elevatorStop.PanToToken", "Center view on token"),
			checked: true,
		}],
		chooseLabel: localize(i18n, "EIDUTIL.TYPES.elevatorStop.Go", "Go"),
		cancelLabel: localize(i18n, "Cancel", "Cancel"),
		chooseIconClass: "fa-solid fa-elevator",
		cancelIconClass: "fa-solid fa-xmark",
		returnDetails: true,
	});
	if (!choice) return null;
	return {
		stop: choice.value,
		panToToken: choice.options?.panToToken !== false,
	};
}

function localize(i18n, key, fallback) {
	const localized = i18n?.localize?.(key);
	return localized && localized !== key ? localized : fallback;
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
