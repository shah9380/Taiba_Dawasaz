import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { SearchBarComponent } from "../search-bar/search-bar.component";

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.page.html',
  styleUrls: ['./product-detail.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, SearchBarComponent]
})
export class ProductDetailPage implements OnInit {

  constructor() { }

  items = Array(10).fill({item_id: 1, title: 'Sample Item', description: 'This is a sample item description.', image: 'assets/icon/herbs__cat_1.png', price: 9.99, badge: 'New', isFavorite: false, units: 0, category: 'Herbs', weight: '500g'}); ;

  ngOnInit() {

  }

  ngAfterViewInit() {
    this.items.push({item_id: 2, title: 'Another Item', description: 'This is another item description.', image: 'assets/icon/dryfruits_icon_1.jpg', price: 19.99, badge: 'Sale', isFavorite: true, units: 1, category: 'Dry Fruits', weight: '1kg'});
  }

}
