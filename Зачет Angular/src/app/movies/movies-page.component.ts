import { Component } from '@angular/core';
import { MovieCardComponent } from './movie-card.component';
import { SearchBarComponent } from './search-bar.component';
import { MOVIES } from '../data/movies';
import { Movie } from '../models/movie.model';

@Component({
  selector: 'app-movies-page',
  imports: [MovieCardComponent, SearchBarComponent],
  templateUrl: './movies-page.component.html',
  styleUrl: './movies-page.component.css',
})
export class MoviesPageComponent {
  readonly movies = MOVIES;
  readonly genres = [...new Set(MOVIES.map((movie) => movie.genre))].sort((a, b) =>
    a.localeCompare(b, 'ru'),
  );
  searchTerm = '';
  selectedGenre = 'Все жанры';

  get filteredMovies(): Movie[] {
    const search = this.searchTerm.trim().length >= 2 ? this.searchTerm.trim().toLocaleLowerCase('ru') : '';

    return this.movies.filter((movie) => {
      const matchesGenre = this.selectedGenre === 'Все жанры' || movie.genre === this.selectedGenre;
      const searchableText = `${movie.title} ${movie.originalTitle} ${movie.director}`.toLocaleLowerCase('ru');
      const matchesSearch = !search || searchableText.includes(search);

      return matchesGenre && matchesSearch;
    });
  }
}
