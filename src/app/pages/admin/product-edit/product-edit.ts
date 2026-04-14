import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ICategory } from '../../../interfaces/category';

@Component({
  selector: 'app-product-edit',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-edit.html',
  styleUrl: './product-edit.css',
})
export class ProductEdit implements OnInit {
  productForm = new FormGroup({
    name: new FormControl('', Validators.required),
    image: new FormControl('', Validators.required),
    price: new FormControl(0, [Validators.required, Validators.min(0)]),
    description: new FormControl('', Validators.required),
    categoryId: new FormControl('', Validators.required),
  });

  categories: ICategory[] = [];
  productId: string = '';

  http = inject(HttpClient);
  route = inject(ActivatedRoute);
  router = inject(Router);

  ngOnInit() {
    this.productId = this.route.snapshot.params['id'];
    this.http.get<ICategory[]>('http://localhost:3000/categories').subscribe({
      next: (data) => this.categories = data,
      error: (err) => console.log(err)
    })
    this.http.get(`http://localhost:3000/products/${this.productId}`).subscribe({
      next: (data: any) => {
        this.productForm.controls.name.setValue(data.name)
        this.productForm.controls.image.setValue(data.image)
        this.productForm.controls.price.setValue(data.price)
        this.productForm.controls.description.setValue(data.description)
        this.productForm.controls.categoryId.setValue(data.categoryId)
      },
      error: (err) => {
        console.log(err);
      }
    })
  }

  handleSubmit() {
    if (this.productForm.invalid) {

      this.http.put(`http://localhost:3000/products/${this.productId}`, this.productForm.value).subscribe({
        next: () => {
          alert('Cập nhật sản phẩm thành công');
          this.router.navigate(['/admin/products']);
        },
        error: (err) => {
          console.log(err);
          alert('Có lỗi xảy ra');
        }
      })
    }
  }
}