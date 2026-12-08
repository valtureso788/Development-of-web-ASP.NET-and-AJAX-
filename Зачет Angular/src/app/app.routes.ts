import { Routes } from '@angular/router';
import { MovieDetailComponent } from './movies/movie-detail.component';
import { MoviesPageComponent } from './movies/movies-page.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'movies' },
  { path: 'movies', component: MoviesPageComponent },
  { path: 'movies/:id', component: MovieDetailComponent },
  { path: '**', redirectTo: 'movies' },
];
