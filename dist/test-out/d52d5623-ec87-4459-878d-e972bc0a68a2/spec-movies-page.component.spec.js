import {
  MoviesPageComponent,
  init_app_routes,
  init_movies_page_component,
  routes
} from "./chunk-EI2FQVTO.js";
import {
  init_router,
  provideRouter
} from "./chunk-66JCUHWY.js";
import {
  TestBed,
  init_testing
} from "./chunk-QPMD27OK.js";
import {
  __async,
  __commonJS
} from "./chunk-3FMBEB3S.js";

// src/app/movies/movies-page.component.spec.ts
var require_movies_page_component_spec = __commonJS({
  "src/app/movies/movies-page.component.spec.ts"(exports) {
    init_testing();
    init_router();
    init_app_routes();
    init_movies_page_component();
    describe("MoviesPageComponent", () => {
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [MoviesPageComponent],
          providers: [provideRouter(routes)]
        }).compileComponents();
      }));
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
      it("shows the minimum-length hint for a one-character query", () => {
        const fixture = TestBed.createComponent(MoviesPageComponent);
        fixture.componentInstance.searchTerm = "\u0438";
        fixture.detectChanges();
        expect(fixture.nativeElement.textContent).toContain("\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043C\u0438\u043D\u0438\u043C\u0443\u043C 2 \u0441\u0438\u043C\u0432\u043E\u043B\u0430");
      });
    });
  }
});
export default require_movies_page_component_spec();
//# sourceMappingURL=spec-movies-page.component.spec.js.map
