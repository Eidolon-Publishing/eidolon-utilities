import { findFooterElement } from "./scene-config-footer.js";

export function setTabButtonContent(button, label, iconClass) {
	if (!(button instanceof HTMLElement)) return;

	button.textContent = "";

	const icon = document.createElement("i");
	icon.className = iconClass;
	icon.setAttribute("inert", "");
	button.append(icon, " ");

	const text = document.createElement("span");
	text.textContent = label;
	button.append(text);
}

export function createTabButton(nav, group, tabId) {
	const reference = nav.querySelector("[data-tab]");
	const tagName = reference?.tagName || "A";
	const button = document.createElement(tagName);

	if (reference instanceof HTMLElement) {
		button.className = reference.className;
	}

	button.classList.remove("active");

	if (tagName === "BUTTON") {
		button.type = "button";
	}

	button.dataset.action = "tab";
	button.dataset.tab = tabId;
	if (group) button.dataset.group = group;
	button.setAttribute("aria-selected", "false");
	button.setAttribute("aria-pressed", "false");

	return button;
}

export function createTabPanel(body, group, tabId) {
	const panel = document.createElement("div");
	panel.classList.add("tab");
	panel.dataset.tab = tabId;
	if (group) panel.dataset.group = group;
	panel.dataset.applicationPart = tabId;
	panel.setAttribute("hidden", "true");

	const footer = findFooterElement(body);
	body.insertBefore(panel, footer ?? null);
	return panel;
}

export function syncTabVisibility(app, group, tabId, button, panel) {
	if (!(button instanceof HTMLElement) || !(panel instanceof HTMLElement)) return;

	const activeTab = app?.tabGroups?.[group];
	const isActive = typeof activeTab === "string"
		? activeTab === tabId
		: button.classList.contains("active") || panel.classList.contains("active");

	if (isActive) {
		button.classList.add("active");
		button.setAttribute("aria-selected", "true");
		button.setAttribute("aria-pressed", "true");
		panel.classList.add("active");
		panel.removeAttribute("hidden");
		panel.removeAttribute("aria-hidden");
		return;
	}

	button.classList.remove("active");
	button.setAttribute("aria-selected", "false");
	button.setAttribute("aria-pressed", "false");
	panel.classList.remove("active");
	panel.setAttribute("hidden", "true");
}
