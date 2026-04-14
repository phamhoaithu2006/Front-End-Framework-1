import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ProductCard } from '../../components/product-card/product-card';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { IProduct } from '../../interfaces/product';

@Component({
  selector: 'app-product-detail',
  imports: [ProductCard, CommonModule],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail implements OnInit {
  http = inject(HttpClient);
  route = inject(ActivatedRoute)
  changdt = inject(ChangeDetectorRef)
  product: IProduct | null = null;
  products: IProduct[] = [];
  mainImageUrl: string = '';
  router = inject(Router)
  quantity: number = 1;

  increase() {
    this.quantity++;
  }

  decrease() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  addToCart() {
    if (this.product) {
      const cartItem = {
        ...this.product, quantity: this.quantity
      };
      let cart = JSON.parse(localStorage.getItem('cart') || '[]');
      const index = cart.findIndex((item: any) => item.id === cartItem.id);

      if (index !== -1) {
        cart[index].quantity += this.quantity;
      } else {
        cart.push(cartItem);
      }
      localStorage.setItem('cart', JSON.stringify(cart));
      this.router.navigate(['/cart'])
    }
  }

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    this.http.get<IProduct>(`http://localhost:3000/products/${id}`).subscribe({
      next: (data) => {
        this.product = data;
        this.mainImageUrl = data.image;
        this.changdt.markForCheck();
      },
      error: (err) => console.log(err)
    })
  }
  changeImage(url: string) {
    this.mainImageUrl = url;
  }
}
