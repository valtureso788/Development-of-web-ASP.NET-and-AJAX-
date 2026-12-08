import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MOVIES } from '../data/movies';
import { Movie } from '../models/movie.model';

@Component({
  selector: 'app-movie-detail',
  imports: [RouterLink],
  templateUrl: './movie-detail.component.html',
  styleUrl: './movie-detail.component.css',
})
export class MovieDetailComponent {
  movie: Movie | undefined;

  constructor(private readonly route: ActivatedRoute) {
    this.route.paramMap.subscribe((params) => {
      const id = Number(params.get('id'));
      this.movie = MOVIES.find((item) => item.id === id);
    });
  }
}
