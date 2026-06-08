import { TOKEN_COOKIE } from "./Vars";

function getCookie(name: string): string | null {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);

  if (parts.length === 2) {
    const cookieValue = parts.pop()?.split(";").shift();
    return cookieValue || null;
  }

  return null;
}

export function getToken(): string {
  try {
    const token = getCookie(TOKEN_COOKIE);
    if (token) return token;

    throw new Error("Could not fetch token in cookie.");
  } catch (e: any) {
    throw new Error(e.message);
  }
}
