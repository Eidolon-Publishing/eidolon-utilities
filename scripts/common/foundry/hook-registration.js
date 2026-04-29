export function createHookRegistrationGuard(name, { logger = null } = {}) {
	let registered = false;

	return {
		get registered() {
			return registered;
		},
		run(register) {
			if (registered) {
				logger?.debug?.("Hook registration skipped; already registered.", { name });
				return false;
			}
			registered = true;
			register();
			logger?.debug?.("Hook registration completed.", { name });
			return true;
		},
	};
}
