export interface GeoJsonFeature {
  type: 'Feature';
  geometry: {
    type: 'Polygon' | 'MultiPolygon' | string;
    coordinates: any;
  };
  properties?: Record<string, any>;
}
