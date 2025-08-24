import {Component, computed, effect, inject, signal} from '@angular/core';
import {CommuneService} from '../services/commune-service';
import {CommuneItem} from '../../model/Commune';
import {CommunesListItem} from './communes-list-item/communes-list-item';
import {FormsModule} from '@angular/forms';
import {MatButton} from '@angular/material/button';
import {Paginate} from '../layout/component/paginate/paginate';
import {CommunesSearchForm} from './communes-search-form/communes-search-form';
import {Slice} from '../../model/Slice';

@Component({
  selector: 'app-communes',
  imports: [
    CommunesListItem,
    FormsModule,
    MatButton,
    Paginate,
    CommunesSearchForm
  ],
  templateUrl: './communes.html',
  styleUrl: './communes.css'
})
export class Communes {
  private service = inject(CommuneService);

  page = signal(0);
  size = signal(20);
  query = signal('');
  loading = signal(false);
  data = signal<Slice<CommuneItem> | null>(null);
  error = signal<string | null>(null);
  loadingOrError = computed(() => this.loading() && "Loading" || !!this.error() && this.error());
  private params = computed(() => ({
    page: this.page(),
    size: this.size(),
    q: this.query().trim()
  }));
  constructor() {
    effect(() => {
      this.fetch();
    });
  }

  fetch() {
    this.loading.set(true);
    this.error.set(null);
    this.service.list(this.page(), this.size(), this.query())
      .subscribe({
        next: slice => { this.data.set(slice); this.loading.set(false);},
        error: err => { this.error.set('Impossible de charger les communes'); this.loading.set(false); }
      });
  }

  onSearch() {
    this.page.set(0);
    this.fetch();
  }
  updateQuery(q: string) {
    this.query.set(q);
    this.onSearch()
  }
  paginate(page: number) {
    this.page.set(page);
  }
}
