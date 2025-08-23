import {Component, effect, inject, signal} from '@angular/core';
import {CommuneService} from '../services/commune-service';
import {CommuneItem, Slice} from '../Model/Commune';
import {RouterLink} from '@angular/router';
import {CommunesListItem} from './communes-list-item/communes-list-item';
import {FormsModule} from '@angular/forms';
import {MatButton} from '@angular/material/button';

@Component({
  selector: 'app-communes',
  imports: [
    CommunesListItem,
    FormsModule,
    MatButton
  ],
  templateUrl: './communes.html',
  styleUrl: './communes.css'
})
export class Communes {
  private service = inject(CommuneService);

  page = signal(0);
  size = signal(20);
  q = signal('');
  loading = signal(false);
  data = signal<Slice<CommuneItem> | null>(null);
  error = signal<string | null>(null);

  constructor() {
    effect(() => {
      this.fetch();
    });
  }

  fetch() {
    this.loading.set(true);
    this.error.set(null);
    this.service.list(this.page(), this.size(), this.q())
      .subscribe({
        next: slice => { this.data.set(slice); this.loading.set(false); },
        error: err => { this.error.set('Impossible de charger les communes'); this.loading.set(false); }
      });
  }

  onSearch() {
    this.page.set(0); // reset
    this.fetch();
  }

  nextPage() { if (!this.data()?.last) this.page.update(p => p + 1); }
  prevPage() { if (!this.data()?.first && this.page() > 0) this.page.update(p => p - 1); }
}
