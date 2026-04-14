import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ProductCard } from '../../components/product-card/product-card';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-shop',
  imports: [CommonModule, ProductCard],
  templateUrl: './shop.html',
  styleUrl: './shop.css',
})
export class Shop implements OnInit {
  http = inject(HttpClient);
  route = inject(ActivatedRoute)
  changdt = inject(ChangeDetectorRef)
  products: any[] = [];

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = params['id']
      const keyword = params['keyword'];

      this.http.get<any[]>('http://localhost:3000/products').subscribe({
        next: (data) => {
          if (id) {
            this.products = data.filter((item: any) => item.categoryId == id);
          }
          else if (keyword) {
            this.products = data.filter((item: any) =>
              item.name.toLowerCase().includes(keyword.toLowerCase())
            );
          } else {
            this.products = data;
          }
          this.changdt.markForCheck();
        },
        error: (err) => console.log(err)
      })
    })
  }
}
