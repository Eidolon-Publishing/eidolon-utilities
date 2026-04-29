import {
	ALL_DIRECTIONS,
	DIRECTION_ICONS,
	DIRECTION_ICONS_FROM,
	DIRECTION_LABELS
} from "../model/direction-matching.js";

export function activateDirectionPills(container, eventSelect) {
	const hidden = container.querySelector('input[type="hidden"]');
	const pillBox = container.querySelector(".eidutil-pill-box");
	const hint = container.querySelector(".eidutil-pill-empty-hint");
	const addWrapper = container.querySelector(".eidutil-pill-add-wrapper");
	const addBtn = container.querySelector(".eidutil-pill-add");
	const dropdown = container.querySelector(".eidutil-pill-dropdown");
	if (!hidden || !pillBox || !addBtn || !dropdown) return;

	refreshDirectionPillIcons(container, eventSelect);

	if (eventSelect) {
		eventSelect.addEventListener("change", () => refreshDirectionPillIcons(container, eventSelect));
	}

	const syncHidden = () => {
		const values = [...pillBox.querySelectorAll(".eidutil-pill")].map((pill) => pill.dataset.value);
		hidden.value = values.join(",");
	};

	const updateHint = () => {
		if (hint) hint.style.display = pillBox.querySelectorAll(".eidutil-pill").length > 0 ? "none" : "";
	};

	const updateAddButton = () => {
		const count = pillBox.querySelectorAll(".eidutil-pill").length;
		if (addWrapper) addWrapper.style.display = count >= ALL_DIRECTIONS.length ? "none" : "";
	};

	const updateDropdownOptions = () => {
		const current = new Set(hidden.value ? hidden.value.split(",") : []);
		for (const opt of dropdown.querySelectorAll(".eidutil-pill-option")) {
			opt.style.display = current.has(opt.dataset.value) ? "none" : "";
		}
	};

	const addPill = (dir) => {
		const icons = getDirectionIconMap(eventSelect);
		const pill = document.createElement("span");
		pill.classList.add("eidutil-pill");
		pill.dataset.value = dir;
		pill.innerHTML =
			`<i class="fa-solid ${icons[dir]}"></i> ` +
			`<span>${DIRECTION_LABELS[dir]}</span>` +
			`<a class="eidutil-pill-remove"><i class="fa-solid fa-xmark"></i></a>`;
		pillBox.appendChild(pill);
	};

	pillBox.addEventListener("click", (event) => {
		const removeBtn = event.target.closest(".eidutil-pill-remove");
		if (!removeBtn) return;
		event.preventDefault();
		removeBtn.closest(".eidutil-pill").remove();
		syncHidden();
		updateHint();
		updateAddButton();
		updateDropdownOptions();
	});

	addBtn.addEventListener("pointerdown", (event) => {
		event.preventDefault();
		event.stopPropagation();
		updateDropdownOptions();
		const opening = dropdown.style.display === "none";
		dropdown.style.display = opening ? "block" : "none";
		if (opening) {
			setTimeout(() => {
				const closeHandler = (ev) => {
					if (dropdown.contains(ev.target)) return;
					dropdown.style.display = "none";
					document.removeEventListener("pointerdown", closeHandler, true);
				};
				document.addEventListener("pointerdown", closeHandler, true);
			}, 0);
		}
	});

	dropdown.addEventListener("pointerdown", (event) => {
		const opt = event.target.closest(".eidutil-pill-option");
		if (!opt) return;
		event.preventDefault();
		event.stopPropagation();
		addPill(opt.dataset.value);
		syncHidden();
		dropdown.style.display = "none";
		updateHint();
		updateAddButton();
	});
}

function getDirectionIconMap(eventSelect) {
	return eventSelect?.value === "enter" ? DIRECTION_ICONS_FROM : DIRECTION_ICONS;
}

function refreshDirectionPillIcons(container, eventSelect) {
	const icons = getDirectionIconMap(eventSelect);
	for (const pill of container.querySelectorAll(".eidutil-pill")) {
		const dir = pill.dataset.value;
		const icon = pill.querySelector("i:first-child");
		if (icon && icons[dir]) icon.className = `fa-solid ${icons[dir]}`;
	}
	for (const opt of container.querySelectorAll(".eidutil-pill-option")) {
		const dir = opt.dataset.value;
		const icon = opt.querySelector("i");
		if (icon && icons[dir]) icon.className = `fa-solid ${icons[dir]}`;
	}
}
