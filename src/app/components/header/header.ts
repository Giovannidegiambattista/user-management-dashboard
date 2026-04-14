import { Component } from '@angular/core';
import { SearchService } from '../../services/search.service';
@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  isDark = false;

  constructor(public searchService: SearchService) {}
  
  toggleTheme() {
    this.isDark = !this.isDark;
    document.documentElement.classList.toggle('dark');
  }

  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchService.setSearchTerm(value);
  }
}
