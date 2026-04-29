import { sharedPathDepth } from "../../common/ui/foundry-compat.js";

export function activateScenePicker({
	root,
	hiddenTarget,
	currentFolder = "",
	onSelect = () => {},
	onClose = () => {}
} = {}) {
	const container = root.querySelector(".eidutil-scene-picker");
	if (!container) return;

	const search = container.querySelector(".eidutil-scene-search");
	const clearBtn = container.querySelector(".eidutil-scene-clear");
	const template = root.querySelector(".eidutil-scene-dropdown-data");
	if (!search || !template) return;

	const dropdown = document.createElement("div");
	dropdown.classList.add("eidutil-scene-dropdown");
	dropdown.style.display = "none";
	dropdown.innerHTML = template.innerHTML;
	document.body.appendChild(dropdown);

	const allGroups = [...dropdown.querySelectorAll(".eidutil-scene-group-label")];
	let selectedLabel = "";

	const positionDropdown = () => {
		const rect = search.getBoundingClientRect();
		dropdown.style.top = `${rect.bottom + 2}px`;
		dropdown.style.left = `${rect.left}px`;
		dropdown.style.width = `${rect.width}px`;
	};

	const groupIndex = buildDropdownGroupIndex(allGroups);

	const filter = (q) => {
		const query = (q || "").toLowerCase().trim();

		if (!query) {
			groupIndex.sort((a, b) => a.folderPath.localeCompare(b.folderPath));
			for (const group of groupIndex) {
				group.groupEl.style.display = "";
				dropdown.appendChild(group.groupEl);
				for (const opt of group.options) {
					opt.style.display = "";
					dropdown.appendChild(opt);
				}
			}
			return;
		}

		for (const group of groupIndex) {
			const groupText = group.folderPath.toLowerCase();
			let hasVisible = false;
			for (const opt of group.options) {
				const text = opt.textContent.toLowerCase();
				const visible = text.includes(query) || groupText.includes(query);
				opt.style.display = visible ? "" : "none";
				if (visible) hasVisible = true;
			}
			group.groupEl.style.display = hasVisible ? "" : "none";
			group._hasVisible = hasVisible;
		}

		const sorted = [...groupIndex].sort((a, b) => {
			if (a._hasVisible !== b._hasVisible) return a._hasVisible ? -1 : 1;
			const depthA = sharedPathDepth(currentFolder, a.folderPath);
			const depthB = sharedPathDepth(currentFolder, b.folderPath);
			if (depthA !== depthB) return depthB - depthA;
			return a.folderPath.localeCompare(b.folderPath);
		});

		for (const group of sorted) {
			dropdown.appendChild(group.groupEl);
			for (const opt of group.options) {
				dropdown.appendChild(opt);
			}
		}
	};

	const scrollToCurrentFolder = () => {
		requestAnimationFrame(() => {
			const target = currentFolder
				? dropdown.querySelector(`.eidutil-scene-group-label[data-folder="${CSS.escape(currentFolder)}"]:not([style*="display: none"])`)
				: dropdown.querySelector('.eidutil-scene-group-label:not([style*="display: none"])');
			if (target) target.scrollIntoView({ block: "start" });
		});
	};

	const openDropdown = () => {
		filter(search.value === selectedLabel ? "" : search.value);
		positionDropdown();
		dropdown.style.display = "block";
		scrollToCurrentFolder();

		setTimeout(() => {
			const closeHandler = (event) => {
				if (container.contains(event.target) || dropdown.contains(event.target)) return;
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

	const select = (id, label) => {
		onSelect(id);
		if (hiddenTarget) hiddenTarget.value = id;
		selectedLabel = label;
		search.value = label;
		if (clearBtn) clearBtn.style.display = id ? "" : "none";
		dropdown.style.display = "none";
	};

	search.addEventListener("focus", () => {
		search.select();
		openDropdown();
	});

	search.addEventListener("input", () => {
		filter(search.value);
		positionDropdown();
		dropdown.style.display = "block";
		if (!search.value.trim()) scrollToCurrentFolder();
	});

	dropdown.addEventListener("pointerdown", (event) => {
		const opt = event.target.closest(".eidutil-scene-option");
		if (!opt) return;
		event.preventDefault();
		event.stopPropagation();
		select(opt.dataset.id, opt.textContent.trim());
	});

	if (clearBtn) {
		clearBtn.addEventListener("click", (event) => {
			event.preventDefault();
			select("", "");
			search.focus();
		});
	}

	search.addEventListener("keydown", (event) => {
		if (event.key === "Escape") {
			closeDropdown();
			search.blur();
		} else if (event.key === "Enter") {
			event.preventDefault();
			const first = dropdown.querySelector('.eidutil-scene-option:not([style*="display: none"])');
			if (first) first.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
		}
	});

	onClose(() => dropdown.remove());
}

function buildDropdownGroupIndex(allGroups) {
	const groupIndex = [];
	for (const groupEl of allGroups) {
		const folderPath = groupEl.dataset.folder || "";
		const options = [];
		let sibling = groupEl.nextElementSibling;
		while (sibling && !sibling.classList.contains("eidutil-scene-group-label")) {
			if (sibling.classList.contains("eidutil-scene-option")) {
				options.push(sibling);
			}
			sibling = sibling.nextElementSibling;
		}
		groupIndex.push({ groupEl, folderPath, options });
	}
	return groupIndex;
}
