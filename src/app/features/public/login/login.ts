import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html'
})
export class Login {

  email = '';
  password = '';

  constructor(private http: HttpClient, private router: Router) {}

  login() {
    const data = {
      email: this.email,
      password: this.password
    };

    this.http.post('http://localhost:8080/api/users/login', data)
      .subscribe({
        next: (res: any) => {
          console.log("Login Success:", res);

          localStorage.setItem('token', res.token);

          alert("Login successful");

          // next step later
          // this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          console.log(err);
          alert("Login failed");
        }
      });
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }
}