import { Component } from '@angular/core';
import { Child } from '../child/child/child';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [Child, FormsModule],
  templateUrl: './parent.html',
})
export class Parent {
  productname = '';
  rating = 0;

  updateRating(stars: number) {
    this.rating = stars;
  }
}
