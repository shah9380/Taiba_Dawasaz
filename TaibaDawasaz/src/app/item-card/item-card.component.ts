import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';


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

  constructor() {

  }

}
