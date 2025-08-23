import {inject, Injectable} from '@angular/core';
import {environment} from '../environment/environment';
import {HttpClient, HttpParams} from "@angular/common/http";
import {Observable} from 'rxjs';
import {Commune, CommuneItem, Slice} from '../Model/Commune';

@Injectable({
  providedIn: 'root'
})
export class CommuneService {
  private http = inject(HttpClient);
  private base = `${environment.apiUrl}/communes`;

  list(page = 0, size = 20, search?: string) : Observable<Slice<CommuneItem>> {
    let params = new HttpParams().set('page', page).set('size', size);
    if (search?.trim()) params = params.set('q', search.trim());
    return this.http.get<Slice<CommuneItem>>(this.base, { params });
  }

  getByInsee(idOrInsee: string | number): Observable<Commune> {
    return this.http.get<Commune>(`${this.base}/${idOrInsee}`);
  }
}
