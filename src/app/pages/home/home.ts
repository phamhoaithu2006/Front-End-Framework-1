import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ProductCard } from '../../components/product-card/product-card';
import { HttpClient } from '@angular/common/http';
import { IProduct } from '../../interfaces/product';

@Component({
  selector: 'app-home',
  imports: [CommonModule, ProductCard],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  http = inject(HttpClient);
  changdt = inject(ChangeDetectorRef);
  products: IProduct[] = [];

  ngOnInit() {
    this.http.get<IProduct[]>('http://localhost:3000/products').subscribe({
      next: (data) => {
        this.products = data;
        this.changdt.markForCheck();
      },
      error: (err) => console.log(err)
    })
  }
}