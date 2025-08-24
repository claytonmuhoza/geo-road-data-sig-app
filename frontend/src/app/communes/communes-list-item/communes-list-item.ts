import {Component, input, signal} from '@angular/core';
import {MatCard, MatCardActions, MatCardSubtitle, MatCardTitle} from '@angular/material/card';
import {CommuneItem} from '../../../model/Commune';
import {RouterLink} from '@angular/router';
import {MatButton} from '@angular/material/button';

@Component({
  selector: 'app-communes-list-item',
  imports: [
    MatCard,
    MatCardTitle,
    MatCardActions,
    MatCardSubtitle,
    RouterLink,
    MatButton
  ],
  templateUrl: './communes-list-item.html',
  styleUrl: './communes-list-item.css'
})

export class CommunesListItem {
  commune = input.required<CommuneItem>();


}
