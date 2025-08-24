export interface Slice<T> {
  content: T[];
  number: number;
  size: number;
  first: boolean;
  last: boolean;
  hasNext?: boolean;
  hasPrevious?: boolean;
  totalElements?: number;
}
