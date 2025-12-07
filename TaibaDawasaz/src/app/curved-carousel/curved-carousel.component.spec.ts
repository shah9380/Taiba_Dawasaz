import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CurvedCarouselComponent } from './curved-carousel.component';

describe('CurvedCarouselComponent', () => {
  let component: CurvedCarouselComponent;
  let fixture: ComponentFixture<CurvedCarouselComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CurvedCarouselComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CurvedCarouselComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize cards', () => {
    expect(component.cards.length).toBe(8);
  });

  it('should double cards for carousel', () => {
    expect(component.doubledCards.length).toBe(24);
  });
});
