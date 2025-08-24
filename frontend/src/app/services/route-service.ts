import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {environment} from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class RouteService {
  http = inject(HttpClient);
  base = `${environment.apiUrl}/routes`;
  getRoutesStat(codeInsee:string): Observable<RouteStat[]>
  {
    return this.http.get<RouteStat[]>(`${this.base}/${codeInsee}/stat`);
  }

}
