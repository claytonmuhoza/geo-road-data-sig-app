import {Component, inject, signal} from '@angular/core';
import {RouteService} from '../../services/route-service';
import {ActivatedRoute} from '@angular/router';
import {TitleCasePipe} from '@angular/common';
import {MatCard, MatCardSubtitle, MatCardTitle} from '@angular/material/card';

@Component({
  selector: 'app-route-statistique',
  imports: [
    TitleCasePipe,
    MatCardTitle,
    MatCardSubtitle,
    MatCard
  ],
  templateUrl: './route-statistique.html',
  styleUrl: './route-statistique.css'
})
export class RouteStatistique {
  routeService = inject(RouteService);
  route = inject(ActivatedRoute);
  statistiques = signal<RouteStat[]>([]);
  constructor() {
    const codeInsee = this.route.snapshot.paramMap.get('codeInsee')!;
    this.routeService.getRoutesStat(codeInsee).subscribe({
      next: routeStat => {
        this.statistiques.set(routeStat);
      },
      error: e => {
        console.log(e);
      }
    });
  }
}
