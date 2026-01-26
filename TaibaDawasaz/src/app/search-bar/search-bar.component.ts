import { Component, OnInit, ViewChild, ElementRef, HostListener, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface SearchItem {
  id: string;
  name: string;
  image: string;
}

@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.component.scss'],
  imports: [CommonModule, FormsModule]
})
export class SearchBarComponent implements OnInit {
  @Input() isLocationNeeded: boolean = true;
  @Input() isBackgroundColorNeeded: boolean = false;
  searchQuery: string = '';
  searchHistory: string[] = [];
  filteredSuggestions: string[] = [];
  filteredItems: SearchItem[] = [];
  isDropdownOpen: boolean = false;

  // Sample items data with images
  sampleItems: SearchItem[] = [
    {
      id: '1',
      name: 'Herbs',
      image: 'assets/icon/herbs__cat_1.png'
    },
    {
      id: '2',
      name: 'Dry Fruits',
      image: 'assets/icon/dryfruits_icon_1.jpg'
    },
    {
      id: '3',
      name: 'Spices',
      image: 'assets/icon/herbs__cat_1.png'
    },
    {
      id: '4',
      name: 'Seeds',
      image: 'assets/icon/dryfruits_icon_1.jpg'
    }
  ];

  @ViewChild('searchInput', { static: false }) searchInput!: ElementRef<HTMLInputElement>;
  @ViewChild('dropdownContainer', { static: false }) dropdownContainer!: ElementRef<HTMLDivElement>;

  ngOnInit() {
    // Load search history from localStorage
    const stored = localStorage.getItem('searchHistory');
    if (stored) {
      this.searchHistory = JSON.parse(stored);
    }
  }

  onSearchInput(event: any) {
    this.searchQuery = event.target.value.trim();

    if (this.searchQuery.length > 0) {
      // Filter items based on input
      this.filteredItems = this.sampleItems.filter(item =>
        item.name.toLowerCase().includes(this.searchQuery.toLowerCase())
      );
      this.filteredSuggestions = this.searchHistory.filter(h =>
        h.toLowerCase().includes(this.searchQuery.toLowerCase())
      );
      this.isDropdownOpen = true;
    } else {
      // Show full history and sample items when input is empty
      this.filteredSuggestions = [...this.searchHistory].reverse();
      this.filteredItems = [...this.sampleItems];
      this.isDropdownOpen = true;
    }
  }

  onSearchFocus() {
    this.isDropdownOpen = true;
    if (this.searchQuery.length === 0) {
      this.filteredSuggestions = [...this.searchHistory].reverse();
      this.filteredItems = [...this.sampleItems];
    }
  }

  onSearchBlur() {
    // Delay closing to allow clicking on suggestions
    setTimeout(() => {
      this.isDropdownOpen = false;
    }, 200);
  }

  selectSuggestion(suggestion: string) {
    this.searchQuery = suggestion;
    this.isDropdownOpen = false;
    this.performSearch();
  }

  selectItem(item: SearchItem) {
    this.searchQuery = item.name;
    this.isDropdownOpen = false;
    this.performSearch();
  }

  performSearch() {
    if (this.searchQuery.trim().length > 0) {
      // Add to history if not already there
      if (!this.searchHistory.includes(this.searchQuery)) {
        this.searchHistory.unshift(this.searchQuery);
        // Keep only last 10 searches
        if (this.searchHistory.length > 10) {
          this.searchHistory.pop();
        }
        // Save to localStorage
        localStorage.setItem('searchHistory', JSON.stringify(this.searchHistory));
      }

      console.log('Searching for:', this.searchQuery);
      // Emit search event or navigate here
      this.searchQuery = '';
      this.isDropdownOpen = false;
    }
  }

  clearHistory() {
    this.searchHistory = [];
    this.filteredSuggestions = [];
    localStorage.removeItem('searchHistory');
  }

  removeHistoryItem(item: string, event: Event) {
    event.stopPropagation();
    this.searchHistory = this.searchHistory.filter(h => h !== item);
    localStorage.setItem('searchHistory', JSON.stringify(this.searchHistory));
    this.filteredSuggestions = this.filteredSuggestions.filter(s => s !== item);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (this.dropdownContainer && !this.dropdownContainer.nativeElement.contains(target) &&
        this.searchInput && !this.searchInput.nativeElement.contains(target)) {
      this.isDropdownOpen = false;
    }
  }
}
