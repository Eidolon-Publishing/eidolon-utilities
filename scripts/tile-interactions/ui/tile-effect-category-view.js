import { makeDropContainer } from "../../common/ui/drag-reorder.js";
import {
	buildEffectSlot,
	renumberSlots
} from "./tile-animation-slot-view.js";

const EFFECT_SLOT_CLASSES = ["ti-always-slot", "ti-idle-slot", "ti-hover-slot"];

export function buildEffectCategory(section, {
	heading,
	hint,
	configs,
	slotClass,
	titlePrefix,
	dropGroup,
	defaultEffect
}) {
	const headingRow = document.createElement("div");
	headingRow.classList.add("ti-section-heading");

	const h = document.createElement("h3");
	h.textContent = heading;
	headingRow.appendChild(h);

	const slotsContainer = document.createElement("div");
	slotsContainer.classList.add("idle-anim__slots", `${slotClass}s`);

	const addBtn = document.createElement("button");
	addBtn.type = "button";
	addBtn.classList.add("ti-section-heading__add");
	addBtn.innerHTML = '<i class="fa-solid fa-plus"></i>';
	addBtn.title = `Add ${heading.toLowerCase()} effect`;
	addBtn.addEventListener("click", () => {
		const count = slotsContainer.querySelectorAll(`.${slotClass}`).length;
		const slot = buildEffectSlot(defaultEffect, count, slotClass, titlePrefix);
		slot.classList.remove("is-collapsed");
		slotsContainer.appendChild(slot);
	});
	headingRow.appendChild(addBtn);
	section.appendChild(headingRow);

	const hintP = document.createElement("p");
	hintP.classList.add("idle-anim__hint");
	hintP.textContent = hint;
	section.appendChild(hintP);

	for (let i = 0; i < configs.length; i++) {
		slotsContainer.appendChild(buildEffectSlot(configs[i], i, slotClass, titlePrefix));
	}
	section.appendChild(slotsContainer);

	makeDropContainer(slotsContainer, {
		dropGroup,
		onDrop(card) {
			if (card.parentElement === slotsContainer) {
				for (const cls of EFFECT_SLOT_CLASSES) {
					if (cls !== slotClass && card.classList.contains(cls)) {
						card.classList.replace(cls, slotClass);
					}
				}
			}
			renumberSlots(slotsContainer, slotClass, titlePrefix);
		},
	});

	return slotsContainer;
}
