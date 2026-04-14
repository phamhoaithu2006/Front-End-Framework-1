import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart implements OnInit {
  cartItems: any[] = [];
  totalPrice: number = 0;

  calculateTotal() {
    this.totalPrice = this.cartItems.reduce((total, item) => {
      return total + (item.price * item.quantity);
    }, 0)
  }

  updateCart() {
    localStorage.setItem('cart', JSON.stringify(this.cartItems));
    this.calculateTotal();
  }

  increase(index: number) {
    this.cartItems[index].quantity++;
    this.updateCart();
  }

  decrease(index: number) {
    if (this.cartItems[index].quantity > 1) {
      this.cartItems[index].quantity--;
      this.updateCart();
    }
  }

  remove(index: number) {
    if (confirm('Bạn có chắc chắn muốn xóa không?')) {
      this.cartItems.splice(index, 1);
      this.updateCart();
    }
  }

  ngOnInit() {
    const localCart = localStorage.getItem('cart');
    if (localCart) {
      this.cartItems = JSON.parse(localCart);
    }
    this.calculateTotal();
  }
}
