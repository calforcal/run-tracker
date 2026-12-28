// OAuth `state` handling for the Strava and Spotify redirect flows.
//
// Before redirecting to the provider we generate a random value, remember it
// in sessionStorage, and send it as `state`. The provider echoes it back on
// the callback, and the callback page only exchanges the code if it matches.
// This stops someone from sending a victim a callback link carrying the
// attacker's own code, which would otherwise sign the victim into the
// attacker's account (or link the attacker's Spotify to the victim's).

export type OAuthProvider = "strava" | "spotify";
export type StravaMode = "login" | "register";

interface StoredState {
  value: string;
  mode?: StravaMode;
}

const storageKey = (provider: OAuthProvider) => `oauth_state_${provider}`;

function randomState(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

// Creates and stores a fresh state value, then sends the browser to the
// provider's authorize URL with it attached.
export function startOAuth(provider: OAuthProvider, authorizeUrl: string, mode?: StravaMode): void {
  const stored: StoredState = { value: randomState(), mode };
  sessionStorage.setItem(storageKey(provider), JSON.stringify(stored));

  const separator = authorizeUrl.includes("?") ? "&" : "?";
  window.location.assign(`${authorizeUrl}${separator}state=${stored.value}`);
}

// Checks the state returned on the callback against the stored one. The
// stored value is removed either way, so each state can be used only once.
// Returns the stored entry on a match, or null if it is missing or differs.
export function consumeOAuthState(provider: OAuthProvider, returned: string | null): StoredState | null {
  const key = storageKey(provider);
  const raw = sessionStorage.getItem(key);
  sessionStorage.removeItem(key);

  if (!raw || !returned) {
    return null;
  }

  let stored: StoredState;
  try {
    stored = JSON.parse(raw) as StoredState;
  } catch {
    return null;
  }

  return stored.value === returned ? stored : null;
}
