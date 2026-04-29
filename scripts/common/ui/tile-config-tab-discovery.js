function elementDepth(element, stopAt = null) {
	let depth = 0;
	let current = element;
	while (current instanceof HTMLElement && current !== stopAt) {
		depth += 1;
		current = current.parentElement;
	}
	return depth;
}

function getAppTabGroups(app) {
	if (!Array.isArray(app?._tabs)) return new Set();
	return new Set(app._tabs.map((tab) => tab?._group).filter((group) => typeof group === "string" && group));
}

function getElementTabGroup(element) {
	if (!(element instanceof HTMLElement)) return null;
	return element.dataset.group ?? element.querySelector("[data-group]")?.dataset?.group ?? null;
}

function countPanelsForGroup(root, group) {
	if (!(root instanceof HTMLElement)) return 0;
	const tabs = Array.from(root.querySelectorAll(".tab[data-tab]"));
	if (!group) return tabs.length;
	return tabs.filter((tab) => tab instanceof HTMLElement && tab.dataset.group === group).length;
}

function collectParentTabContainers(root, group = null) {
	if (!(root instanceof HTMLElement)) return [];
	const containers = new Map();
	for (const tab of root.querySelectorAll(".tab[data-tab]")) {
		if (!(tab instanceof HTMLElement)) continue;
		if (group && tab.dataset.group !== group) continue;
		const parent = tab.parentElement;
		if (!(parent instanceof HTMLElement)) continue;
		containers.set(parent, (containers.get(parent) ?? 0) + 1);
	}
	return Array.from(containers.entries()).map(([element, tabCount]) => ({ element, tabCount }));
}

export function findTabNav(root, app = null) {
	if (!(root instanceof HTMLElement)) return null;

	const selectors = [
		"nav.sheet-tabs[data-group]",
		"nav.tabs[data-group]",
		"nav.sheet-tabs",
		"nav.tabs"
	];

	const candidates = [];
	for (const selector of selectors) {
		for (const nav of root.querySelectorAll(selector)) {
			if (!(nav instanceof HTMLElement) || candidates.includes(nav)) continue;
			candidates.push(nav);
		}
	}

	if (!candidates.length) return null;

	const appGroups = getAppTabGroups(app);
	const ranked = candidates.map((nav) => {
		const group = getElementTabGroup(nav);
		const panelCount = countPanelsForGroup(root, group);
		const depth = elementDepth(nav, root);
		const groupBonus = group && appGroups.has(group) ? 100 : 0;
		return {
			nav,
			group,
			panelCount,
			depth,
			score: groupBonus + panelCount * 10 - depth
		};
	});

	ranked.sort((left, right) => right.score - left.score || left.depth - right.depth);
	return ranked[0]?.nav ?? null;
}

export function findTabBody(root, nav) {
	if (!(root instanceof HTMLElement)) return null;
	const group = getElementTabGroup(nav);

	const scopedCandidates = [];
	if (nav?.parentElement instanceof HTMLElement) {
		const parent = nav.parentElement;
		scopedCandidates.push(parent.querySelector(":scope > .sheet-body"));
		scopedCandidates.push(parent.querySelector(":scope > .window-content"));
	}

	const groupedContainers = collectParentTabContainers(root, group)
		.sort((left, right) => right.tabCount - left.tabCount || elementDepth(left.element, root) - elementDepth(right.element, root))
		.map((entry) => entry.element);

	const candidates = [
		nav?.parentElement?.querySelector?.(":scope > .sheet-body"),
		...scopedCandidates,
		...groupedContainers,
		root.querySelector(".sheet-body"),
		root.querySelector(".tab[data-tab]")?.parentElement,
		nav?.parentElement
	];

	return candidates.find((candidate) => candidate instanceof HTMLElement) ?? null;
}

export function getTabGroup(nav, body) {
	return (
		nav?.dataset?.group
		?? nav?.querySelector?.("[data-group]")?.dataset?.group
		?? body?.querySelector?.(".tab[data-group]")?.dataset?.group
		?? null
	);
}
