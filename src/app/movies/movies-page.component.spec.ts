import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { routes } from '../app.routes';
import { MoviesPageComponent } from './movies-page.component';

describe('MoviesPageComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MoviesPageComponent],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('combines a director search with the selected genre', () => {
    const page = new MoviesPageComponent();
    page.searchTerm = 'НОЛАН';
    page.selectedGenre = 'Фантастика';

    expect(page.filteredMovies.map((movie) => movie.title)).toEqual(['Интерстеллар', 'Начало']);
  });

  it('does not apply a one-character search before the minimum length is reached', () => {
    const page = new MoviesPageComponent();
    page.searchTerm = 'x';
    page.selectedGenre = 'Драма';

    expect(page.filteredMovies.length).toBe(3);
  });

  it('returns an empty result when no movie matches', () => {
    const page = new MoviesPageComponent();
    page.searchTerm = 'фильма-которого-нет';

    expect(page.filteredMovies).toEqual([]);
  });

  it('shows the minimum-length hint for a one-character query', () => {
    const fixture = TestBed.createComponent(MoviesPageComponent);
    fixture.componentInstance.searchTerm = 'и';
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Введите минимум 2 символа');
  });
});
