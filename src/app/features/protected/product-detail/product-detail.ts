import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../../core/services/product';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-detail.html'
})
export class ProductDetail implements OnInit {

  product: any;
  similarProducts: any[] = [];
  compareProducts: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('id');

    this.productService.getAllProducts().subscribe((data: any) => {

      this.product = data.find((p: any) => p.id == id);

      if (this.product) {
        this.similarProducts = data.filter(
          (p: any) =>
            p.category === this.product.category &&
            p.id != this.product.id
        );
      }

      this.cdr.detectChanges();
    });
  }

  addToCompare(product: any) {
    this.compareProducts = [this.product, product]; // 🔥 MAIN FIX
  }

  clearCompare() {
    this.compareProducts = [];
  }
}