import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../../core/services/product';
import { CartService } from '../../../core/services/cart';
import { WishlistService } from '../../../core/services/wishlist';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.html'
})
export class Products implements OnInit {

  products: any[] = [];
  loading = true;

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private wishlistService: WishlistService,
      private router:Router,

    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;

    this.productService.getAllProducts().subscribe({
      next: (res: any) => {
        console.log("API RESPONSE:", res);

        this.products = res;
        this.loading = false;

        this.cdr.detectChanges();   // 🔥 force UI update
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }

  addToCart(product: any) {
    this.cartService.addToCart(product);
    alert("Added to cart");
  }

  trackById(index: number, item: any) {
    return item.id;
  }
  addToWishlist(product: any) {
  this.wishlistService.add(product);
  alert("Added to wishlist");
}
goToDetail(id: number) {
  this.router.navigate(['/product', id]);
}
}