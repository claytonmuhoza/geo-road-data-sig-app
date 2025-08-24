import {GeoJsonFeature} from './GeoJsonFeature';

export interface CommuneItem {
  id: number;
  nom: string;
  codeInsee: string;
}
export interface Commune {
  id: number;
  nom: string;
  codeInsee: string;
  geoJson: GeoJsonFeature;
}

