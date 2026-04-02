import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CompareService {

  private selected: any[] = [];

  private selectedSubject = new BehaviorSubject<any[]>([]);
  selected$ = this.selectedSubject.asObservable();

  add(product: any) {

    const exists = this.selected.find(p => p.id === product.id);
    if (exists) {
      alert("Already added");
      return;
    }

    if (this.selected.length < 2) {
      this.selected.push(product);
      this.selectedSubject.next([...this.selected]);
    } else {
      alert("Only 2 products allowed");
    }
  }

  getAll() {                 // ✅ FIX
    return this.selected;
  }

  clear() {
    this.selected = [];
    this.selectedSubject.next([]);
  }
}