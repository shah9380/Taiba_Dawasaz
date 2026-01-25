import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ItemCardComponent } from './item-card.component';

describe('ItemCardComponent', () => {
  let component: ItemCardComponent;
  let fixture: ComponentFixture<ItemCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItemCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ItemCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit cardClicked when card is clicked', () => {
    spyOn(component.cardClicked, 'emit');
    component.item = { title: 'Test Item' };

    component.onCardClick();

    expect(component.cardClicked.emit).toHaveBeenCalledWith(component.item);
  });

  it('should toggle favorite status', () => {
    spyOn(component.favoriteToggled, 'emit');
    component.item = { title: 'Test Item', isFavorite: false };

    const event = new MouseEvent('click');
    spyOn(event, 'stopPropagation');

    component.toggleFavorite(event);

    expect(event.stopPropagation).toHaveBeenCalled();
    expect(component.item.isFavorite).toBe(true);
    expect(component.favoriteToggled.emit).toHaveBeenCalledWith(component.item);
  });

  it('should display item properties correctly', () => {
    component.item = {
      title: 'Test Product',
      description: 'A test product',
      price: '$19.99',
      badge: 'NEW',
    };
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    expect(compiled.querySelector('.card-title')?.textContent).toContain(
      'Test Product'
    );
  });
});
