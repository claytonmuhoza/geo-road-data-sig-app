import { Routes } from '@angular/router';
import {Communes} from './communes/communes';
import {CommuneDetail} from './communes/commune-detail/commune-detail';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'communes' },
  {path:'communes', component: Communes},
  {path:'communes/:codeInsee', component: CommuneDetail},
];
