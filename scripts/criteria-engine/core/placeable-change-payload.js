import { areValuesEqual, isPlainObject } from "./utils.js";

export function buildChangedPayload(currentSource, resolved) {
	const update = { _id: resolved._id };

	for (const [key, value] of Object.entries(resolved)) {
		if (key === "_id") continue;

		const currentValue = currentSource?.[key];
		if (isPlainObject(value) && isPlainObject(currentValue)) {
			const nested = buildChangedPayload(currentValue, { _id: resolved._id, ...value });
			if (!nested) continue;

			const nestedKeys = Object.keys(nested).filter((nestedKey) => nestedKey !== "_id");
			if (nestedKeys.length > 0) {
				update[key] = {};
				for (const nestedKey of nestedKeys) {
					update[key][nestedKey] = nested[nestedKey];
				}
			}
			continue;
		}

		if (!areValuesEqual(currentValue, value)) {
			update[key] = value;
		}
	}

	const changedKeys = Object.keys(update).filter((key) => key !== "_id");
	return changedKeys.length > 0 ? update : null;
}
