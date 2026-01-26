import { Component, OnInit, OnDestroy } from '@angular/core';
import { SearchBarComponent } from '../search-bar/search-bar.component';
import { CardItem, ItemCardComponent } from "../item-card/item-card.component";
import { Router } from '@angular/router';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [SearchBarComponent, ItemCardComponent]
})
export class Tab2Page implements OnInit, OnDestroy {
onItemClick($event: CardItem) {
throw new Error('Method not implemented.');
}
onFavorite($event: CardItem) {
throw new Error('Method not implemented.');
}
  private circle: HTMLElement | null = null;
  private touchStartX = 0;
  private lastX = 0;
  private currentRotation = 0;
  private velocity = 0;
  private animationId: number | null = null;
  private isDragging = false;
  private inactivityTimeout: any = null;
  private autoRotationId: any = null;
  private lastInteractionTime = Date.now();

  constructor(private router: Router) {
  }

  ngOnInit() {
    this.circle = document.querySelector('.circle_1');
    if (this.circle) {
      // Use arrow functions to preserve 'this' context
      this.circle.addEventListener('touchstart', this.handleTouchStart.bind(this));
      this.circle.addEventListener('touchmove', this.handleTouchMove.bind(this));
      this.circle.addEventListener('touchend', this.handleTouchEnd.bind(this));
    }

    // Start auto-rotation timer after 3 seconds
    //this.startAutoRotationTimer();
  }


  onTouchStart(e: any) {
    this.handleTouchStart(e);
  }

  onTouchMove(e: any) {
    this.handleTouchMove(e);
  }

  onTouchEnd(e: any) {
    this.handleTouchEnd(e);
  }

  private handleTouchStart(e: TouchEvent) {
    this.isDragging = true;
    this.touchStartX = e.touches[0].clientX;
    this.lastX = e.touches[0].clientX;
    this.lastInteractionTime = Date.now();

    if (this.circle) {
      this.circle.classList.add('dragging');
    }

    // Stop auto-rotation while dragging
    if (this.autoRotationId !== null) {
      cancelAnimationFrame(this.autoRotationId);
      this.autoRotationId = null;
    }

    // Cancel any ongoing momentum animation
    if (this.animationId !== null) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }

    // Reset inactivity timer
    if (this.inactivityTimeout !== null) {
      clearTimeout(this.inactivityTimeout);
    }
  }

  private handleTouchMove(e: TouchEvent) {
    if (!this.isDragging || !this.circle) return;

    const currentX = e.touches[0].clientX;
    const deltaX = currentX - this.lastX;

    // Calculate new rotation: incremental movement from last position
    // Right swipe (positive deltaX) = clockwise = negative rotation
    // Left swipe (negative deltaX) = counter-clockwise = positive rotation
    this.circle.style.animation = 'none';
    this.currentRotation -= deltaX * 0.5;

    // Use CSS custom property so numbers can counter-rotate to stay readable
    this.circle.style.setProperty('--circle-rotation', `${this.currentRotation}deg`);

    // Update last position for next move event
    this.lastX = currentX;
  }

  private handleTouchEnd(e: TouchEvent) {
    if (!this.circle) return;

    this.isDragging = false;
    this.circle.classList.remove('dragging');

    // Snap to nearest number position (15 degrees per number: 360/24)
    const snappedRotation = this.snapToNearestNumber(this.currentRotation);

    // Animate to snapped position
    this.animateToSnappedPosition(snappedRotation);

    // Restart auto-rotation timer after user finishes interacting
    this.lastInteractionTime = Date.now();
    //this.startAutoRotationTimer();
  }

  private snapToNearestNumber(rotation: number): number {
    // Don't normalize to 0-360, keep the actual rotation value
    // Just find the nearest 30-degree increment
    const snapAngle = 15;
    const snappedRotation = Math.round(rotation / snapAngle) * snapAngle;

    return snappedRotation;
  }

  private animateToSnappedPosition(targetRotation: number) {
    if (!this.circle) return;

    const startRotation = this.currentRotation;
    const duration = 400; // ms - smooth snap animation
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing function for smooth deceleration (cubic ease-out)
      const easeProgress = 1 - Math.pow(1 - progress, 3);

      const currentRotation = startRotation + (targetRotation - startRotation) * easeProgress;

      if (this.circle) {
        this.circle.style.setProperty('--circle-rotation', `${currentRotation}deg`);
      }

      if (progress < 1) {
        this.animationId = requestAnimationFrame(animate);
      } else {
        this.currentRotation = targetRotation;
        this.animationId = null;
      }
    };

    this.animationId = requestAnimationFrame(animate);
  }

  private animateWithMomentum() {
    if (!this.circle) return;

    const animate = () => {
      // Apply friction to slow down gradually
      this.velocity *= 0.94;
      this.currentRotation += this.velocity;

      this.circle!.style.transform = `translate(-50%, -50%) rotate(${this.currentRotation}deg)`;

      // Continue if there's still momentum
      if (Math.abs(this.velocity) > 0.1) {
        this.animationId = requestAnimationFrame(animate);
      } else {
        this.animationId = null;
        // Resume CSS animation
        if (this.circle) {
          this.circle.style.animation = 'rotateLinear 16s linear infinite';
        }
      }
    };

    this.animationId = requestAnimationFrame(animate);
  }

  private startAutoRotationTimer() {
    if (this.inactivityTimeout !== null) {
      clearTimeout(this.inactivityTimeout);
    }

    // Start auto-rotation after 3 seconds of inactivity
    this.inactivityTimeout = setTimeout(() => {
      if (!this.isDragging) {
        this.startAutoRotation();
      }
    }, 3000);
  }

  private startAutoRotation() {
    if (!this.circle) return;

    const rotationSpeed = 0.05; // degrees per frame (very slow)

    const autoRotate = () => {
      if (!this.isDragging) {
        this.currentRotation += rotationSpeed;
        if (this.circle) {
          this.circle.style.setProperty('--circle-rotation', `${this.currentRotation}deg`);
        }
        this.autoRotationId = requestAnimationFrame(autoRotate);
      }
    };

    this.autoRotationId = requestAnimationFrame(autoRotate);
  }


  ngOnDestroy() {
    if (this.circle) {
      this.circle.removeEventListener('touchstart', this.handleTouchStart.bind(this));
      this.circle.removeEventListener('touchmove', this.handleTouchMove.bind(this));
      this.circle.removeEventListener('touchend', this.handleTouchEnd.bind(this));
    }

    if (this.animationId !== null) {
      cancelAnimationFrame(this.animationId);
    }

    if (this.autoRotationId !== null) {
      cancelAnimationFrame(this.autoRotationId);
    }

    if (this.inactivityTimeout !== null) {
      clearTimeout(this.inactivityTimeout);
    }
  }
}



