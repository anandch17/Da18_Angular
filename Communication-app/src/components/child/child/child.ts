import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-child',
  standalone: true,
  imports:[CommonModule],
  templateUrl: './child.html',
})
export class Child {
  rating = input<number>(0);
  ratingChange = output<number>();

  setRating(stars: number) {
    const newRating=this.rating()===stars?stars-1:stars;
    this.ratingChange.emit(newRating);
  }
}
