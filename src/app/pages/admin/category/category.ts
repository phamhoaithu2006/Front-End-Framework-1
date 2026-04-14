import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ICategory } from '../../../interfaces/category';

@Component({
  selector: 'app-category',
  imports: [CommonModule, RouterLink],
  templateUrl: './category.html',
  styleUrl: './category.css',
})
export class AdminCategory implements OnInit {
  categories: ICategory[] = [];
  http = inject(HttpClient);
  changdt = inject(ChangeDetectorRef);

  ngOnInit() {
    this.http.get<ICategory[]>('http://localhost:3000/categories').subscribe({
      next: (data) => {
        this.categories = data;
        this.changdt.markForCheck();

      },
      error: (err) => {
        console.log(err);
      }
    })
  }

  handleDelete = (id: string) => {
    if (confirm('Bạn có chắc muốn xóa danh mục này không?')) {
      this.http.delete(`http://localhost:3000/categories/${id}`).subscribe({
        next: () => {
          this.categories = this.categories.filter(item => item.id !== id);
          this.changdt.markForCheck();
        },
        error: (err) => {
          console.log(err);
          alert('Xóa thất bại')
        }
      })
    }
  }
}
