const ROLE_ENV = {
  gm: {
    username: "GM_USERNAME",
    password: "GM_PASSWORD"
  },
  player: {
    username: "PLAYER_USERNAME",
    password: "PLAYER_PASSWORD"
  }
};

export function envFlag(name, defaultValue = false) {
  const raw = process.env[name];
  if (raw == null || raw === "") return defaultValue;
  return ["1", "true", "yes", "on"].includes(raw.trim().toLowerCase());
}

export function getConfiguredFoundryUrl() {
  const profile = process.env.FOUNDRY_PROFILE?.trim();
  const profileKey = profile ? `FOUNDRY_${profile.toUpperCase()}_URL` : null;
  const rawUrl = process.env.FOUNDRY_URL?.trim() || (profileKey ? process.env[profileKey]?.trim() : "");
  if (!rawUrl) {
    const suffix = profileKey ? ` or ${profileKey}` : "";
    throw new Error(`Missing required environment variable: FOUNDRY_URL${suffix}`);
  }
  return normalizeFoundryJoinUrl(rawUrl);
}

export function normalizeFoundryJoinUrl(rawUrl) {
  const url = new URL(rawUrl);
  if (url.pathname === "" || url.pathname === "/") {
    url.pathname = "/join";
  }
  return url.toString();
}

export function hasRoleCredentials(role) {
  const env = ROLE_ENV[role];
  if (!env) return false;
  return Boolean(process.env[env.username]?.trim() && process.env[env.password]?.trim());
}

export function requireRoleCredentials(role) {
  const env = ROLE_ENV[role];
  if (!env) throw new Error(`Unknown auth role: ${role}`);

  const username = process.env[env.username]?.trim();
  const password = process.env[env.password]?.trim();
  if (!username) throw new Error(`Missing required environment variable: ${env.username}`);
  if (!password) throw new Error(`Missing required environment variable: ${env.password}`);
  return { username, password };
}
