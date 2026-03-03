import { environment } from "../../../environments/environment";

export interface EventItem {
  id: string | number;
  nombreEvento: string;
  fecha?: string;
}

export async function fetchEventsSimple(fecha: string): Promise<EventItem[]> {
  const queryString = fecha ? `?fecha=${encodeURIComponent(fecha)}` : '';
  const url = `${environment.API_BASE}/events${queryString}`;

  const res = await fetch(url, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });

  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }

  return res.json();
}

export function mockEvents(): EventItem[] {
  return [
    { id: 1, nombreEvento: 'Concierto de Rock', fecha: new Date().toISOString()},
    { id: 2, nombreEvento: 'Feria de Ciencia', fecha: new Date().toISOString()},
    { id: 3, nombreEvento: 'Clase de Yoga', fecha: new Date().toISOString()}
  ];
}
