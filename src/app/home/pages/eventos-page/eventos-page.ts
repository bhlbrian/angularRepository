

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { fetchEventsSimple, EventItem, mockEvents } from '../../services/events.service';

@Component({
  selector: 'eventos-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './eventos-page.html',
})
export class EventosPage implements OnInit {
  events: EventItem[] = [];
  loading = false;
  error = '';
  fecha = '2026/02/20'

  async ngOnInit() {
    this.loading = true;
    try {
      this.events = await fetchEventsSimple(this.fecha);
    } catch (err: any) {
      console.warn('fetchEvents error, usando mock', err);
      this.error = 'No se pudo cargar desde la API, mostrando datos de ejemplo.';
      this.events = mockEvents();
    } finally {
      this.loading = false;
    }
  }
}
