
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

export interface GeoJsonFeature {
  type: 'Feature';
  geometry: {
    type: 'Polygon' | 'MultiPolygon' | string;
    coordinates: any; // GeoJSON standard
  };
  properties?: Record<string, any>;
}

export interface Slice<T> {
  content: T[];
  number: number;  // page index
  size: number;    // page size
  first: boolean;
  last: boolean;
  hasNext?: boolean;
  hasPrevious?: boolean;
  totalElements?: number; // si votre backend l’envoie, sinon omettre
}
