export const MODULE_ID = "eidolon-utilities";

let operationCounter = 0;

function resolveDebugSetting() {
	try {
		return Boolean(globalThis.game?.settings?.get?.(MODULE_ID, "debug"));
	} catch (_error) {
		return false;
	}
}

function resolveConsole(consoleRef) {
	return consoleRef ?? globalThis.console;
}

function normalizeContext(context) {
	if (!context || typeof context !== "object") return null;
	return context;
}

function resolveDebugEnabled(debugEnabled) {
	if (typeof debugEnabled === "function") return Boolean(debugEnabled());
	if (debugEnabled !== undefined) return Boolean(debugEnabled);
	return resolveDebugSetting();
}

function formatPrefix(namespace, operationId = null) {
	const parts = [MODULE_ID];
	if (namespace) parts.push(namespace);
	if (operationId) parts.push(operationId);
	return `${parts.join(" | ")} |`;
}

function write(level, {
	namespace,
	operationId = null,
	message,
	context = null,
	error = null,
	consoleRef = null,
}) {
	const target = resolveConsole(consoleRef);
	const method = target?.[level] ?? target?.log;
	if (typeof method !== "function") return;

	const args = [formatPrefix(namespace, operationId), message];
	const normalizedContext = normalizeContext(context);
	if (normalizedContext) args.push(normalizedContext);
	if (error) args.push(error);
	method.apply(target, args);
}

export function createOperationId(prefix = "op") {
	operationCounter += 1;
	return `${prefix}-${Date.now().toString(36)}-${operationCounter.toString(36)}`;
}

export function createLogger(namespace, {
	consoleRef = null,
	debugEnabled,
	operationId = null,
} = {}) {
	function child(extraNamespace, options = {}) {
		const joined = extraNamespace ? `${namespace}:${extraNamespace}` : namespace;
		return createLogger(joined, {
			consoleRef,
			debugEnabled,
			operationId,
			...options,
		});
	}

	function withOperation(nextOperationId = createOperationId(namespace || "op")) {
		return createLogger(namespace, {
			consoleRef,
			debugEnabled,
			operationId: nextOperationId,
		});
	}

	return {
		child,
		withOperation,
		get operationId() {
			return operationId;
		},
		debug(message, context) {
			if (!resolveDebugEnabled(debugEnabled)) return;
			write("debug", { namespace, operationId, message, context, consoleRef });
		},
		info(message, context) {
			write("info", { namespace, operationId, message, context, consoleRef });
		},
		warn(message, context) {
			write("warn", { namespace, operationId, message, context, consoleRef });
		},
		error(message, errorOrContext, maybeContext) {
			const hasError = errorOrContext instanceof Error;
			write("error", {
				namespace,
				operationId,
				message,
				context: hasError ? maybeContext : errorOrContext,
				error: hasError ? errorOrContext : null,
				consoleRef,
			});
		},
		event(eventName, context = {}, level = "debug") {
			const message = `event:${eventName}`;
			if (level === "debug") {
				this.debug(message, context);
			} else if (level === "warn") {
				this.warn(message, context);
			} else if (level === "error") {
				this.error(message, context);
			} else {
				this.info(message, context);
			}
		},
	};
}
