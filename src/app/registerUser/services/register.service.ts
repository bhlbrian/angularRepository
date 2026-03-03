import { environment } from "../../../environments/environment";
import { RegisterResponse } from "../interfaces/register.interface";

export async function registerUser(nombre: string, apellido: string, username: string, password: string, correo: string){
  const res = await fetch(`${environment.API_BASE}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nombre, apellido, username, password, correo }),
  });
  if (!res.ok) return { success: false, message: `HTTP ${res.status}` };
  return res.json();
}
