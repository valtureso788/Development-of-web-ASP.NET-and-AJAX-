import {
  MoviesPageComponent,
  init_movies_page_component
} from "./chunk-2P4GNWZP.js";
import "./chunk-R4YPXXHA.js";
import "./chunk-3FMBEB3S.js";

// src/app/movies/movies-page.component.spec.ts
init_movies_page_component();
describe("MoviesPageComponent", () => {
  it("combines a director search with the selected genre", () => {
    const page = new MoviesPageComponent();
    page.searchTerm = "\u041D\u041E\u041B\u0410\u041D";
    page.selectedGenre = "\u0424\u0430\u043D\u0442\u0430\u0441\u0442\u0438\u043A\u0430";
    expect(page.filteredMovies.map((movie) => movie.title)).toEqual(["\u0418\u043D\u0442\u0435\u0440\u0441\u0442\u0435\u043B\u043B\u0430\u0440", "\u041D\u0430\u0447\u0430\u043B\u043E"]);
  });
  it("does not apply a one-character search before the minimum length is reached", () => {
    const page = new MoviesPageComponent();
    page.searchTerm = "x";
    page.selectedGenre = "\u0414\u0440\u0430\u043C\u0430";
    expect(page.filteredMovies.length).toBe(3);
  });
  it("returns an empty result when no movie matches", () => {
    const page = new MoviesPageComponent();
    page.searchTerm = "\u0444\u0438\u043B\u044C\u043C\u0430-\u043A\u043E\u0442\u043E\u0440\u043E\u0433\u043E-\u043D\u0435\u0442";
    expect(page.filteredMovies).toEqual([]);
  });
});
//# sourceMappingURL=spec-movies-page.component.spec.js.map
