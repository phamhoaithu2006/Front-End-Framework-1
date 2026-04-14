import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';


@Component({
  selector: 'app-category-edit',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './category-edit.html',
  styleUrl: './category-edit.css',
})
export class CategoryEdit implements OnInit {
  categoryForm = new FormGroup({
    name: new FormControl('', Validators.required),
  })

  http = inject(HttpClient);
  route = inject(ActivatedRoute);
  router = inject(Router);
  categoryId: string = '';

  ngOnInit() {
    this.categoryId = this.route.snapshot.params['id'];
    this.http.get(`http://localhost:3000/categories/${this.categoryId}`).subscribe({
      next: (data: any) => {
        this.categoryForm.patchValue({ name: data.name })
      },
      error: (err) => {
        console.log(err);
      }
    })
  }

  handleSubmit() {
    if (this.categoryForm.invalid) {
      const dataForm = this.categoryForm.value;

      this.http.put(`http://localhost:3000/categories/${this.categoryId}`, dataForm).subscribe({
        next: () => {
          alert('Cập nhật thành công');
          this.router.navigate(['admin/categories']);
        },
        error: (err) => {
          console.log(err);
          alert('Có lỗi xảy ra');
        }
      })
    }
  }
}
