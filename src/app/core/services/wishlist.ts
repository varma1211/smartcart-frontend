import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {

  private wishlist: any[] = [];

  // 🔥 real-time count
  private wishlistCount = new BehaviorSubject<number>(0);
  wishlistCount$ = this.wishlistCount.asObservable();

  add(product: any) {
    this.wishlist.push(product);
    this.wishlistCount.next(this.wishlist.length);
  }

  getAll() {
    return this.wishlist;
  }

  remove(index: number) {
    this.wishlist.splice(index, 1);
    this.wishlistCount.next(this.wishlist.length);
  }
}