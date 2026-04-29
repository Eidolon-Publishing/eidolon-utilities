/**
 * Returns a promise that resolves after `ms` milliseconds, or rejects if the
 * signal is aborted before then.
 *
 * @param {number} ms
 * @param {AbortSignal} signal
 * @returns {Promise<void>}
 */
export function cancellableDelay(ms, signal) {
	if (ms <= 0) return Promise.resolve();
	return new Promise((resolve, reject) => {
		if (signal.aborted) return reject(signal.reason);
		const timer = setTimeout(resolve, ms);
		signal.addEventListener("abort", () => {
			clearTimeout(timer);
			reject(signal.reason);
		}, { once: true });
	});
}

/**
 * @param {Array<Promise<{ok: boolean, failure?: object}>>} stepPromises
 * @param {AbortSignal} signal
 * @returns {Promise<Array<{ok: boolean, failure?: object}>|null>}
 */
export function waitForStepPromises(stepPromises, signal) {
	if (stepPromises.length === 0) return Promise.resolve([]);
	if (signal.aborted) return Promise.resolve(null);

	return new Promise((resolve, reject) => {
		const onAbort = () => resolve(null);
		signal.addEventListener("abort", onAbort, { once: true });

		Promise.all(stepPromises)
			.then((results) => {
				signal.removeEventListener("abort", onAbort);
				resolve(results);
			})
			.catch((err) => {
				signal.removeEventListener("abort", onAbort);
				reject(err);
			});
	});
}
