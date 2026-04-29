export function parseCanonicalTimeString(timeText) {
  if (typeof timeText !== "string") return null;
  const trimmed = timeText.trim();
  if (!trimmed) return null;

  const match = trimmed.match(/^([0-9]{1,2}):([0-9]{2})(?::([0-9]{2}))?$/);
  if (!match) return null;

  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  const seconds = match[3] !== undefined ? Number(match[3]) : null;

  if (!Number.isInteger(hours) || !Number.isInteger(minutes)) return null;
  if (hours < 0 || hours > 23) return null;
  if (minutes < 0 || minutes > 59) return null;

  if (seconds !== null) {
    if (!Number.isInteger(seconds)) return null;
    if (seconds < 0 || seconds > 59) return null;
  }

  return {
    hours,
    minutes,
    seconds
  };
}

export function formatCanonicalTime({ hours, minutes, seconds }) {
  if (!Number.isInteger(hours) || !Number.isInteger(minutes)) return null;
  if (hours < 0 || hours > 23) return null;
  if (minutes < 0 || minutes > 59) return null;

  const hourText = String(hours).padStart(2, "0");
  const minuteText = String(minutes).padStart(2, "0");

  if (Number.isInteger(seconds)) {
    if (seconds < 0 || seconds > 59) return null;
    const secondText = String(seconds).padStart(2, "0");
    return `${hourText}:${minuteText}:${secondText}`;
  }

  return `${hourText}:${minuteText}`;
}
