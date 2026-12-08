import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  imports: [FormsModule],
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.css',
})
export class SearchBarComponent {
  @Input() genres: string[] = [];
  @Input() searchTerm = '';
  @Input() selectedGenre = 'Все жанры';

  @Output() readonly searchTermChange = new EventEmitter<string>();
  @Output() readonly selectedGenreChange = new EventEmitter<string>();
}
