import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IProduct } from '../../../interfaces/product';

@Component({
  selector: 'app-product',
  imports: [RouterLink, CommonModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class AdminProduct implements OnInit {
  products: IProduct[] = [];

  http = inject(HttpClient);
  changdt = inject(ChangeDetectorRef);

  ngOnInit() {
    this.http.get<IProduct[]>('http://localhost:3000/products').subscribe({
      next: (data) => {
        this.products = data;
        this.changdt.markForCheck();
      },
      error: (err) => {
        console.log(err);
      }
    })
  }

  handleDelete = (id: string) => {
    if (confirm('bạn có chắc muốn xóa sản phẩm này không')) {
      this.http.delete(`http://localhost:3000/products/${id}`).subscribe({
        next: () => {
          alert('Xóa thành công');
          this.products = this.products.filter(item => item.id !== id);
          this.changdt.markForCheck();
        },
        error: (err) => {
          console.log(err);
          alert('Xóa thất bại');
        }
      })
    }
  }
}
