import {Component, input} from '@angular/core';
import {Commune} from '../../../../model/Commune';
import * as L from 'leaflet';
import {GeoJSON} from 'leaflet';

@Component({
  selector: 'app-commune-detail-map',
  imports: [],
  templateUrl: './commune-detail-map.html',
  styleUrl: './commune-detail-map.css'
})
export class CommuneDetailMap {
  commune = input.required<Commune | null>();
  geoLayer?: L.GeoJSON;
  map?: L.Map;
  ngOnInit() {
    this.map = L.map('map-detail-commune', { zoomControl: true });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap'
    }).addTo(this.map);
    this.map.setView([46.8, 2.4], 6);
    if(this.commune())
    {
      const geom: GeoJSON.Geometry | GeoJSON.Feature | null =
        this.commune() && (this.commune() as any).geomJson
          ? (typeof (this.commune() as any).geomJson === 'string'
            ? JSON.parse((this.commune() as any).geomJson)
            : (this.commune() as any).geomJson)
          : null;

      if (!geom) {
        //this.error.set('Géométrie absente');
        console.log("erreur")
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
    }
  }
  ngOnDestroy() {
    this.map?.remove();
  }

}
