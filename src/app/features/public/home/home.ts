import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html'
})
export class Home {

  constructor(private router: Router) {}

  goToLogin() {
    this.router.navigate(['/login']);
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }
  isLoggedIn = false;

ngOnInit() {
  const token = localStorage.getItem('token');

  if (token) {
    this.isLoggedIn = true;
    this.router.navigate(['/dashboard']);
  }
}
}