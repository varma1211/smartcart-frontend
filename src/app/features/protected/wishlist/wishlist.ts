import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WishlistService } from '../../../core/services/wishlist';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './wishlist.html'
})
export class Wishlist implements OnInit {

  items: any[] = [];

  constructor(private wishlistService: WishlistService) {}

  ngOnInit(): void {
    this.items = this.wishlistService.getAll();
  }

  remove(index: number) {
    this.wishlistService.remove(index);
    this.items = this.wishlistService.getAll();
  }
}