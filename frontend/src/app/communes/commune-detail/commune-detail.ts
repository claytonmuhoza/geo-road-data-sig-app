import { Component, inject, OnDestroy, OnInit, signal, effect } from '@angular/core';
import {ActivatedRoute, RouterLink} from '@angular/router';
import { CommuneService } from '../../services/commune-service';
import { Commune } from '../../../model/Commune';
import * as L from 'leaflet';
import {MatButton} from '@angular/material/button';
import {GeoJSON} from 'leaflet';
import {CommuneDetailMap} from './commune-detail-map/commune-detail-map';
import {RouteStatistique} from '../../routes/route-statistique/route-statistique';

@Component({
  selector: 'app-commune-detail',
  standalone: true,
  imports: [
    RouterLink,
    MatButton,
    CommuneDetailMap,
    RouteStatistique
  ],
  templateUrl: './commune-detail.html',
  styleUrl: './commune-detail.css'
})
export class CommuneDetail {
  private route = inject(ActivatedRoute);
  private service = inject(CommuneService);

  commune = signal<Commune | null>(null);
  error = signal<string | null>(null);


  constructor(){

    const codeInsee = this.route.snapshot.paramMap.get('codeInsee')!;
    this.service.getByInsee(codeInsee).subscribe({
      next: c => {
        this.commune.set(c);


      },
      error: _ => this.error.set('Impossible de charger la commune')
    });
  }


}
