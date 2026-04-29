export function readLinksFromDOM(container) {
	if (!container) return {};
	const links = {};
	for (const section of container.querySelectorAll(".dl-behavior-section")) {
		const behavior = section.dataset.behavior;
		const ids = [];
		for (const entry of section.querySelectorAll(".dl-wall-entry")) {
			if (entry.dataset.wallId) ids.push(entry.dataset.wallId);
		}
		if (ids.length > 0) links[behavior] = ids;
	}
	return links;
}
