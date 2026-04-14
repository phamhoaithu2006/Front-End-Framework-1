import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  http = inject(HttpClient);
  router = inject(Router)

  user = { name: '', email: '', password: '' };

  onRegister() {
    this.http.post('http://localhost:3000/users', this.user).subscribe({
      next: () => {
        alert('Đăng ký thành công');
        this.router.navigate(['/login'])
      },
      error: (err) => console.log(err)
    })
  }
}
