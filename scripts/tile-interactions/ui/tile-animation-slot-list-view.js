export function renumberSlots(container, slotClass, prefix) {
	const slots = container.querySelectorAll(`.${slotClass}`);
	slots.forEach((slot, index) => {
		slot.dataset.index = String(index);
		const title = slot.querySelector(".idle-anim__slot-title");
		if (title) title.textContent = `${prefix} ${index + 1}`;
	});
}
