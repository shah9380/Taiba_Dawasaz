import { Component, NgModule, CUSTOM_ELEMENTS_SCHEMA, ViewChildren, QueryList, ElementRef } from '@angular/core';
import { IonHeader, IonToolbar, IonSearchbar, IonContent, IonButtons, IonButton, IonBadge, IonIcon, IonList, IonItem } from '@ionic/angular/standalone';
import { ExploreContainerComponent } from '../explore-container/explore-container.component';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [IonHeader, IonToolbar, IonSearchbar, IonContent, IonButton, IonBadge, IonIcon, IonList, IonItem, CommonModule, FormsModule, NgIf, NgFor],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class Tab1Page {
  constructor() {}
  searchQuery: string = '';
  showPopup: boolean = false;
  searchSuggestions: string[] = ['Apples', 'Bananas', 'Carrots', 'Milk'];
  cartCount: number = 2;
  location: string = 'California, USA';

  slideOpts = {
    slidesPerView: 4,
    freeMode: true,
  };

  // categories = [
  //   { label: 'Meets', icon: 'assets/icons/meat.png' },
  //   { label: 'Vege', icon: 'assets/icons/vege.png' },
  //   { label: 'Fruits', icon: 'assets/icons/fruits.png' },
  //   { label: 'Breads', icon: 'assets/icons/bread.png' },
  // ];

  categories = ['circle1','circle2','circle3','circle4','circle5','circle6','circle7','circle8','circle9','circle10','circle11','circle12'];

  @ViewChildren('arc, item') itemsRefs!: QueryList<ElementRef>;
  angleOffset: number = 0;          // current displayed angle
targetAngleOffset: number = 0;    // target angle
startX: number = 0;
isDragging: boolean = false;

ngAfterViewInit() {
  this.placeItems(this.angleOffset);
  this.enableDrag();
  this.animateRotation();
}

enableDrag() {
  const el = document.querySelector('.curve-container') as HTMLElement;

  // Desktop
  el.addEventListener('mousedown', (e: MouseEvent) => {
    this.isDragging = true;
    this.startX = e.pageX;
  });

  el.addEventListener('mousemove', (e: MouseEvent) => {
    if (!this.isDragging) return;
    const deltaX = e.pageX - this.startX;
    this.targetAngleOffset += deltaX * 0.5;   // sensitivity
    this.startX = e.pageX;
  });

  el.addEventListener('mouseup', () => (this.isDragging = false));
  el.addEventListener('mouseleave', () => (this.isDragging = false));

  // Mobile / touch
  el.addEventListener('touchstart', (e: TouchEvent) => {
    this.isDragging = true;
    this.startX = e.touches[0].pageX;
  });

  el.addEventListener('touchmove', (e: TouchEvent) => {
    if (!this.isDragging) return;
    const deltaX = e.touches[0].pageX - this.startX;
    this.targetAngleOffset += deltaX * 0.5;
    this.startX = e.touches[0].pageX;
  });

  el.addEventListener('touchend', () => (this.isDragging = false));
  el.addEventListener('touchcancel', () => (this.isDragging = false));
}

animateRotation() {
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

  const animate = () => {
    // Smoothly interpolate
    this.angleOffset = lerp(this.angleOffset, this.targetAngleOffset, 0.1);

    // Update carousel
    this.placeItems(this.angleOffset);

    requestAnimationFrame(animate);
  };

  animate();
}

placeItems(angleOffsetParam: number) {
  const items: HTMLElement[] = Array.from(document.querySelectorAll(".item"));
  const total = items.length;

  const xRadius = 220;   // ellipse width
  const yRadius = 120;   // ellipse height
  const startAngle = 200;
  const endAngle = 530;

  items.forEach((item, i) => {
  const t = i / (total - 1);
  const angleDeg = startAngle + (endAngle - startAngle) * t + angleOffsetParam;
  const angle = angleDeg * Math.PI / 180;

  const x = xRadius * Math.cos(angle);
  const y = yRadius * Math.sin(angle);

  item.style.left = `${x + xRadius}px`;
  item.style.bottom = `${y}px`;

  // Hide items in top half
  if (y > 0) {
    item.style.visibility = 'hidden';  // or opacity = 0
  } else {
    item.style.visibility = 'visible';
  }
});

}

rotate(direction: number) {
  this.targetAngleOffset += direction * 20;  // rotate smoothly
}

}

