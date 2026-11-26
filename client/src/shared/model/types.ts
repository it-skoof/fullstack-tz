export interface PagebleResponse<T>{
    items: T[];
    limit: number;
    offset: number;
    total: number;
}