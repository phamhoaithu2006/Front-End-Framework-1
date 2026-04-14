import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';


@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  router = inject(Router);
  onSearch(keyword: string) {
    if (keyword.trim()) {
      this.router.navigate(['/search', keyword]);
    }
  }
}
