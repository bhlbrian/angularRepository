import { environment } from "../../../environments/environment";

export interface AuthResponse {
  success: boolean;
  message?: string;
  token?: string;
}

export async function loginUser(username: string, password: string): Promise<AuthResponse> {
  const res = await fetch(`${environment.API_BASE}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  if (!res.ok) return { success: false, message: `HTTP ${res.status}` };
  return res.json();
}
