import { createLogger } from "../../common/observability/logger.js";

const logger = createLogger("time-triggers.setting-change-channel");

export function createSettingChangeChannel({
  defaultValue,
  normalize = (value) => value,
  errorMessage,
  onError = (message, error) => logger.error(message, error)
}) {
  const handlers = new Set();
  let cachedValue = normalize(defaultValue);

  function notify(value) {
    cachedValue = normalize(value);
    for (const handler of handlers) {
      callHandler(handler);
    }
  }

  function subscribe(handler) {
    if (typeof handler !== "function") {
      return () => {};
    }

    handlers.add(handler);
    callHandler(handler);

    return () => {
      handlers.delete(handler);
    };
  }

  function callHandler(handler) {
    try {
      handler(cachedValue);
    } catch (error) {
      onError(errorMessage, error);
    }
  }

  return {
    notify,
    subscribe,
    get value() {
      return cachedValue;
    }
  };
}
