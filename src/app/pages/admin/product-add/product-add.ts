import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ICategory } from '../../../interfaces/category';

@Component({
  selector: 'app-product-add',
  imports: [ReactiveFormsModule, ReactiveFormsModule],
  templateUrl: './product-add.html',
  styleUrl: './product-add.css',
})
export class ProductAdd implements OnInit {
  http = inject(HttpClient);
  router = inject(Router);

  productForm = new FormGroup({
    name: new FormControl('', Validators.required),
    image: new FormControl('', Validators.required),
    price: new FormControl(0, [Validators.required, Validators.min(0)]),
    description: new FormControl('', Validators.required),
    categoryId: new FormControl('', Validators.required),
  })

  categories: ICategory[] = [];

  ngOnInit() {
    this.http.get<ICategory[]>('http://localhost:3000/categories').subscribe({
      next: (data) => {
        this.categories = data;
      },
      error: (err) => {
        console.log(err);
      }
    })
  }

  handleSubmit() {
    if (this.productForm.valid) {
      const dataForm = this.productForm.value;

      this.http.post('http://localhost:3000/products', dataForm).subscribe({
        next: (data) => {
          alert('Thêm sản phẩm thành công ');
          this.router.navigate(['admin/products']);
        },
        error: (err) => {
          console.log(err);
          alert('Có lỗi xảy ra')
        }
      })
    } else {
      alert('Vui lòng điền đầy đủ thông tin bắt buộc')
    }
  }
}
