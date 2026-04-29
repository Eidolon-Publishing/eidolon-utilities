import { makeDropContainer } from "../../common/ui/drag-reorder.js";
import { CLICK_TILE_SCALE_DEFAULTS } from "../model/animation-config-schema.js";
import {
	buildClickSlot,
	renumberSlots
} from "./tile-animation-slot-view.js";

export function appendClickSection(section, clickConfigs = []) {
	const clickHeadingRow = document.createElement("div");
	clickHeadingRow.classList.add("ti-section-heading");

	const clickH = document.createElement("h3");
	clickH.textContent = "Click";
	clickHeadingRow.appendChild(clickH);

	const clickSlots = document.createElement("div");
	clickSlots.classList.add("idle-anim__slots", "ti-click-slots");

	const addClickBtn = document.createElement("button");
	addClickBtn.type = "button";
	addClickBtn.classList.add("ti-section-heading__add");
	addClickBtn.innerHTML = '<i class="fa-solid fa-plus"></i>';
	addClickBtn.title = "Add click animation";
	addClickBtn.addEventListener("click", () => {
		const count = clickSlots.querySelectorAll(".ti-click-slot").length;
		const slot = buildClickSlot(CLICK_TILE_SCALE_DEFAULTS, count);
		slot.classList.remove("is-collapsed");
		clickSlots.appendChild(slot);
	});
	clickHeadingRow.appendChild(addClickBtn);
	section.appendChild(clickHeadingRow);

	const clickHint = document.createElement("p");
	clickHint.classList.add("idle-anim__hint");
	clickHint.textContent = "One-shot animation on click.";
	section.appendChild(clickHint);

	for (let i = 0; i < clickConfigs.length; i++) {
		clickSlots.appendChild(buildClickSlot(clickConfigs[i], i));
	}
	section.appendChild(clickSlots);

	makeDropContainer(clickSlots, {
		dropGroup: "click",
		onDrop() {
			renumberSlots(clickSlots, "ti-click-slot", "Animation");
		},
	});

	return clickSlots;
}
