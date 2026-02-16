export interface PageRequest {
  page: number;
  size: number;
  sortBy?: string;
  direction?: 'ASC' | 'DESC';
}
