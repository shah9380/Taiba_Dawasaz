import { Component, OnInit, AfterViewInit, OnDestroy, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { Flip } from 'gsap/Flip';

gsap.registerPlugin(Draggable, Flip);

@Component({
  selector: 'app-curved-carousel',
  templateUrl: './curved-carousel.component.html',
  styleUrls: ['./curved-carousel.component.scss'],
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class CurvedCarouselComponent implements AfterViewInit, OnDestroy {
  cards = [
    { id: 1, icon: 'fish-outline', label: 'Meats', class: 'meats' },
    { id: 2, icon: 'leaf-outline', label: 'Vege', class: 'vege' },
    { id: 3, icon: 'nutrition-outline', label: 'Fruits', class: 'fruits' },
    { id: 4, icon: 'bread-outline', label: 'Breads', class: 'breads' },
    { id: 5, icon: 'milk-outline', label: 'Dairy', class: 'dairy' },
    { id: 6, icon: 'fast-food-outline', label: 'Snacks', class: 'snacks' },
    { id: 7, icon: 'water-outline', label: 'Drinks', class: 'drinks' },
    { id: 8, icon: 'flask-outline', label: 'Spices', class: 'spices' },
  ];

  // Duplicate the cards array for continuous carousel effect
  doubledCards = [...this.cards, ...this.cards, ...this.cards];

  private wheel: HTMLElement | null = null;
  private header: HTMLElement | null = null;
  private currentCard: HTMLElement | null = null;
  private draggable: InstanceType<typeof Draggable> | null = null;

  ngAfterViewInit() {
    this.wheel = document.querySelector('.wheel');
    this.header = document.querySelector('.header');

    if (this.wheel) {
      this.setup();
      this.initDraggable();
      this.initAnimation();
      this.attachCardListeners();
      window.addEventListener('resize', () => this.setup());
    }

    if (this.header) {
      this.header.addEventListener('click', () => this.closeCurrentCard());
    }
  }

  private setup() {
    if (!this.wheel) return;

    const images = gsap.utils.toArray('.wheel__card') as HTMLElement[];
    const radius = this.wheel.offsetWidth / 2;
    const center = radius;
    const slice = 360 / images.length;
    const DEG2RAD = Math.PI / 180;

    gsap.set(images, {
      x: (i: number) => center + radius * Math.sin(i * slice * DEG2RAD),
      y: (i: number) => center - radius * Math.cos(i * slice * DEG2RAD),
      rotation: (i: number) => i * slice,
      xPercent: -50,
      yPercent: -50,
    });
  }

  private initDraggable() {
    if (!this.wheel) return;

    this.draggable = Draggable.create(this.wheel, {
      allowContextMenu: true,
      type: 'rotation',
      trigger: this.wheel,
      inertia: true,
      snap: {
        rotation: gsap.utils.snap(360 / this.doubledCards.length),
      },
    })[0];
  }

  private initAnimation() {
    if (!this.wheel) return;

    gsap.to(this.wheel, {
      rotation: -360,
      ease: 'none',
      duration: this.doubledCards.length * 1.5,
      repeat: -1,
    });
  }

  private attachCardListeners() {
    const cards = gsap.utils.toArray('.wheel__card') as HTMLElement[];
    cards.forEach((card) => {
      card.addEventListener('click', (e) => this.onClickCard(e));
    });
  }

  private onClickCard(e: Event) {
    const card = (e.target as HTMLElement).closest('.wheel__card') as HTMLElement;
    if (!card) return;

    const image = card.querySelector('ion-icon') || card.querySelector('img');
    if (!image) return;

    if (card !== this.currentCard) {
      this.closeCurrentCard();
      this.currentCard = card;

      if (this.header) {
        const state = Flip.getState(image);
        this.header.appendChild(image as Node);
        Flip.from(state, {
          duration: 0.6,
          scale: true,
          ease: 'power1.inOut',
        });
      }
    } else {
      this.closeCurrentCard();
    }
  }

  private closeCurrentCard() {
    if (this.currentCard) {
      const image = this.header?.querySelector('ion-icon') || this.header?.querySelector('img');
      if (image) {
        const state = Flip.getState(image);
        this.currentCard.appendChild(image as Node);
        Flip.from(state, {
          ease: 'power1.inOut',
          scale: true,
        });
      }
      this.currentCard = null;
    }
  }

  ngOnDestroy() {
    if (this.wheel) {
      this.wheel.removeEventListener('resize', () => this.setup());
    }
    if (this.header) {
      this.header.removeEventListener('click', () => this.closeCurrentCard());
    }
    if (this.draggable) {
      this.draggable.kill();
    }
  }
}
