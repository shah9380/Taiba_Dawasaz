import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';


export interface CardItem {
  id?: string | number;
  title: string;
  description?: string;
  image?: string;
  price?: number;
  badge?: string;
  isFavorite?: boolean;
  units: number;
  category: string;
  weight: string;
}

@Component({
  selector: 'app-item-card',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl: './item-card.component.html',
  styleUrls: ['./item-card.component.scss'],
})
export class ItemCardComponent {
  @Input() item!: CardItem;
  @Input() showFavoriteButton = true;
  @Output() cardClicked = new EventEmitter<CardItem>();
  @Output() favoriteToggled = new EventEmitter<CardItem>();

  units: number = 0;

  constructor(private router: Router) {

  }

  routeMeToProduct(productName: string) {
    debugger;
    // Implement your routing logic here
    console.log(`Routing to product details for: ${productName}`);
    this.router.navigate(['/productDetails']);
  }
  stoppingChildEventPropagation(event: Event) {
    event.stopPropagation();
  }
  addOrRemoveItem(event: Event, type: 'add' | 'remove' = 'add') {
    event.stopPropagation();
    if (type === 'add' && this.item.units < 2) {
      this.item.units = (this.item.units || 0) + 1;
    } else if (type === 'remove' && this.item.units && this.item.units > 0) {
      this.item.units = this.item.units - 1;
    }
  }

}
