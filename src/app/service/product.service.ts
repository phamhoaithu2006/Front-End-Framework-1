import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { IProduct } from '../interfaces/product';

@Injectable({
    providedIn: 'root'
})

export class ProductService {
    http = inject(HttpClient);

    API = 'http://localhost:3000/products';

    getAll(keyword: string = '') {
        let params = new HttpParams();

        if (keyword.trim()) {
            params = params.set('q', keyword.trim());
        }

        return this.http.get<IProduct[]>(this.API, { params });
    }

    getById(id: string) {
        return this.http.get<IProduct>(`${this.API}/${id}`)
    }

    create(data: Partial<IProduct>) {
        return this.http.post<IProduct>(this.API, data);
    }

    update(id: string, data: Partial<IProduct>) {
        return this.http.put<IProduct>(`${this.API}/${id}`, data);
    }

    delete(id: string | number) {
        return this.http.delete(`${this.API}/${id}`);
    }
}