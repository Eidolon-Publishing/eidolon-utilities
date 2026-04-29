export const DEFAULT_BRACKET_VALUE = "Standard";

export function parseFileTags(filename) {
	if (typeof filename !== "string") return null;

	let decoded = filename;
	try {
		decoded = decodeURIComponent(filename);
	} catch (_error) {
		// Keep the original string if it is not URI-encoded.
	}

	const match = decoded.match(/\[([^\]]+)\]/);
	if (!match) return null;

	const tags = match[1]
		.split(",")
		.map((entry) => entry.trim())
		.filter(Boolean);

	return tags.length ? tags : null;
}

export function buildFileIndex(
	files,
	positionMap,
	defaultValue = DEFAULT_BRACKET_VALUE,
	valueOverrides = null
) {
	if (!files?.length) return [];

	return files.map((file) => {
		const tags = parseFileTags(file?.name);
		if (!tags) return {};

		const criteria = {};
		for (const [pos, key] of Object.entries(positionMap)) {
			const value = tags[Number(pos)];
			if (value == null) continue;
			const overrideKey = valueOverrides?.[pos]?.[value];
			const resolvedKey = overrideKey ?? key;
			if (value !== defaultValue || overrideKey) {
				criteria[resolvedKey] = value;
			}
		}
		return criteria;
	});
}
