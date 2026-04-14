import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  http = inject(HttpClient);
  router = inject(Router);

  user = { email: '', password: '' };

  onLogin() {
    const email = this.user.email.trim();
    const password = this.user.password.trim();

    this.http.get<any[]>('http://localhost:3000/users').subscribe({
      next: (data) => {
        const matchedUser = data.find((u: any) => u.email === email && u.password === password);
        if (matchedUser) {
          alert('Đăng nhập thành công ');
          localStorage.setItem('currentUser', JSON.stringify(matchedUser));
          this.router.navigate(['/'])
        } else {
          alert('Sai email hoặc mật khẩu');
        }
      },
      error: (err) => console.log(err)
    })
  }
}
