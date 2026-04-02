import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.html'
})
export class Register {

  name = '';
  email = '';
  password = '';

  constructor(private http: HttpClient, private router: Router) {}

  register() {
    const data = {
      name: this.name,
      email: this.email,
      password: this.password
    };

    this.http.post('http://localhost:8080/api/users/signup', data)
      .subscribe({
        next: (res) => {
          console.log("Registered:", res);

          alert("Registration successful");

          // go back to login
          this.router.navigate(['/']);
        },
        error: (err) => {
          console.log(err);
          alert("Registration failed");
        }
      });
  }

  goToLogin() {
    this.router.navigate(['/']);
  }
}