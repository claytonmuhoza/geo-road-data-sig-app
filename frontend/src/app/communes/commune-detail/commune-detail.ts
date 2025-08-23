import { Component, inject, OnDestroy, OnInit, signal, effect } from '@angular/core';
import {ActivatedRoute, RouterLink} from '@angular/router';
import { CommuneService } from '../../services/commune-service';
import { Commune } from '../../Model/Commune';
import * as L from 'leaflet';
import {MatButton} from '@angular/material/button';

@Component({
  selector: 'app-commune-detail',
  standalone: true,
  imports: [
    RouterLink,
    MatButton
  ],
  templateUrl: './commune-detail.html',
  styleUrl: './commune-detail.css'
})
export class CommuneDetail implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private service = inject(CommuneService);

  commune = signal<Commune | null>(null);
  error = signal<string | null>(null);
  map?: L.Map;
  geoLayer?: L.GeoJSON;

  ngOnInit() {
    this.map = L.map('map', { zoomControl: true });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap'
    }).addTo(this.map);
    this.map.setView([46.8, 2.4], 6);

    const codeInsee = this.route.snapshot.paramMap.get('codeInsee')!;
    this.service.getByInsee(codeInsee).subscribe({
      next: c => {
        this.commune.set(c);

        const geom: GeoJSON.Geometry | GeoJSON.Feature | null =
          c && (c as any).geomJson
            ? (typeof (c as any).geomJson === 'string'
              ? JSON.parse((c as any).geomJson)
              : (c as any).geomJson)
            : null;

        if (!geom) {
          this.error.set('Géométrie absente');
          return;
        }

        if (this.geoLayer) {
          this.geoLayer.remove();
        }
        this.geoLayer = L.geoJSON(geom as any, {
          style: () => ({ weight: 2, opacity: 1, fillOpacity: 0.2 })
        }).addTo(this.map!);

        const b = this.geoLayer.getBounds();
        if (b.isValid()) this.map!.fitBounds(b, { padding: [20, 20] });

        setTimeout(() => this.map!.invalidateSize(), 0);
      },
      error: _ => this.error.set('Impossible de charger la commune')
    });
  }

  ngOnDestroy() {
    this.map?.remove();
  }
}
