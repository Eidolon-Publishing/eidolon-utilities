import { escapeHTML as esc, sharedPathDepth } from "../../common/ui/foundry-compat.js";
import {
	buildRegionGroups,
	buildRegionIndex,
	filterRegionIndex,
	resolveRegionUuid
} from "../model/region-picker-index.js";

export function activateRegionPicker(container, currentSceneId, currentSceneFolder, options = {}) {
	const { onSelect = null, resetAfterSelect = false } = options;
	const hidden = container.querySelector('input[type="hidden"]');
	const search = container.querySelector(".eidutil-region-search");
	const uuidInput = container.querySelector(".eidutil-region-uuid");
	const modeBtn = container.querySelector(".eidutil-region-mode");
	const clearBtn = container.querySelector(".eidutil-region-clear");
	const dropdown = container.querySelector(".eidutil-region-dropdown");
	if (!hidden || !search || !uuidInput || !modeBtn || !dropdown) return;

	let regions = null;
	let selectedLabel = search.value || "";
	let uuidMode = false;

	const ensureIndex = () => {
		if (!regions) regions = buildRegionIndex(game.scenes);
		return regions;
	};

	const renderOptions = (filter) => {
		const idx = ensureIndex();
		const matches = filterRegionIndex(idx, filter);

		if (matches.length === 0) {
			dropdown.innerHTML = '<div class="eidutil-region-no-match">No regions found</div>';
			return;
		}

		const groups = buildRegionGroups(matches, {
			currentSceneId,
			currentSceneFolder,
			sharedPathDepth
		});

		let html = "";
		for (const group of groups) {
			html +=
				`<div class="eidutil-region-group-label"${group.isCurrentScene ? ' data-current-scene="true"' : ""}>` +
				`${esc(group.key)}</div>`;
			for (const item of group.items) {
				html +=
					`<a class="eidutil-region-option" data-uuid="${esc(item.uuid)}">` +
					`<i class="fa-solid fa-draw-polygon"></i> ${esc(item.regionName)}</a>`;
			}
		}
		dropdown.innerHTML = html;
	};

	const openDropdown = () => {
		renderOptions(search.value === selectedLabel ? "" : search.value);
		dropdown.style.display = "block";

		requestAnimationFrame(() => {
			const currentGroup = dropdown.querySelector('.eidutil-region-group-label[data-current-scene="true"]');
			if (currentGroup) currentGroup.scrollIntoView({ block: "start" });
		});

		setTimeout(() => {
			const closeHandler = (event) => {
				if (container.contains(event.target)) return;
				closeDropdown();
				document.removeEventListener("pointerdown", closeHandler, true);
			};
			document.addEventListener("pointerdown", closeHandler, true);
		}, 0);
	};

	const closeDropdown = () => {
		dropdown.style.display = "none";
		search.value = selectedLabel;
	};

	const select = (uuid, label) => {
		hidden.value = uuid;
		selectedLabel = label;
		search.value = label;
		if (clearBtn) clearBtn.style.display = uuid ? "" : "none";
		dropdown.style.display = "none";

		if (!uuid) return;
		onSelect?.(uuid, label);
		if (resetAfterSelect) {
			hidden.value = "";
			selectedLabel = "";
			search.value = "";
			uuidInput.value = "";
			if (clearBtn) clearBtn.style.display = "none";
		}
	};

	search.addEventListener("focus", () => {
		search.select();
		openDropdown();
	});

	search.addEventListener("input", () => {
		renderOptions(search.value);
		dropdown.style.display = "block";
	});

	dropdown.addEventListener("pointerdown", (event) => {
		const opt = event.target.closest(".eidutil-region-option");
		if (!opt) return;
		event.preventDefault();
		event.stopPropagation();
		const uuid = opt.dataset.uuid;
		const label = opt.textContent.trim();
		const entry = ensureIndex().find((region) => region.uuid === uuid);
		select(uuid, entry ? `${entry.regionName} — ${entry.sceneName}` : label);
	});

	if (clearBtn) {
		clearBtn.addEventListener("click", (event) => {
			event.preventDefault();
			select("", "");
			uuidInput.value = "";
			search.focus();
		});
	}

	const setMode = (toUuid) => {
		uuidMode = toUuid;
		search.style.display = toUuid ? "none" : "";
		uuidInput.style.display = toUuid ? "" : "none";
		dropdown.style.display = "none";
		modeBtn.querySelector("i").className = toUuid
			? "fa-solid fa-search"
			: "fa-solid fa-keyboard";
		modeBtn.title = toUuid ? "Switch to search" : "Switch to UUID paste";
		if (toUuid) {
			uuidInput.value = hidden.value;
			uuidInput.focus();
			uuidInput.select();
		} else {
			search.value = selectedLabel;
			search.focus();
			search.select();
		}
	};

	modeBtn.addEventListener("click", (event) => {
		event.preventDefault();
		setMode(!uuidMode);
	});

	const commitUuid = () => {
		const raw = uuidInput.value.trim();
		if (!raw) {
			select("", "");
			return;
		}
		const region = resolveRegionUuid(raw, game.scenes);
		if (region) {
			const scene = region.parent;
			select(raw, `${region.name} — ${scene?.name || "?"}`);
			uuidInput.value = raw;
		} else {
			uuidInput.classList.add("eidutil-region-uuid-error");
			setTimeout(() => uuidInput.classList.remove("eidutil-region-uuid-error"), 1500);
		}
	};

	uuidInput.addEventListener("keydown", (event) => {
		if (event.key === "Enter") {
			event.preventDefault();
			commitUuid();
		} else if (event.key === "Escape") {
			uuidInput.blur();
		}
	});
	uuidInput.addEventListener("blur", commitUuid);

	search.addEventListener("keydown", (event) => {
		if (event.key === "Escape") {
			closeDropdown();
			search.blur();
		} else if (event.key === "Enter") {
			event.preventDefault();
			const first = dropdown.querySelector(".eidutil-region-option");
			if (first) first.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
		}
	});
}
