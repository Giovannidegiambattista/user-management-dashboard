import { Component } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  imports: [],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  activeIndex = 0;

  setActive(index: number, event: Event) {
    event.preventDefault();
    this.activeIndex = index;
  }}
