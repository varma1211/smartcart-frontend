import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CompareService } from '../../../core/services/compare';

@Component({
  standalone: true,
  imports: [CommonModule],
  templateUrl: './compare.html'
})
export class Compare implements OnInit {

  products: any[] = [];

  constructor(private compareService: CompareService) {}

  ngOnInit(): void {
    this.products = this.compareService.getAll();
  }
}