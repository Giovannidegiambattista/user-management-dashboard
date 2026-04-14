import { Component } from '@angular/core';

@Component({
  selector: 'app-messages-section',
  imports: [],
  templateUrl: './messages-section.html',
  styleUrl: './messages-section.css',
})

export class MessagesSection {
  currentDate = new Date().toLocaleDateString('it-IT', {
    day: 'numeric',
    month: 'long',
  });
}
