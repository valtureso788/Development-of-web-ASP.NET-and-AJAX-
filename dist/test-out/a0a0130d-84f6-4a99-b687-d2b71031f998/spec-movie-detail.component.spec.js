import {
  MovieDetailComponent,
  init_movie_detail_component
} from "./chunk-RZPAHEKB.js";
import {
  ActivatedRoute,
  convertToParamMap,
  init_router,
  provideRouter
} from "./chunk-7BRXGROV.js";
import {
  BehaviorSubject,
  TestBed,
  init_esm,
  init_testing
} from "./chunk-QPMD27OK.js";
import {
  __async,
  __commonJS
} from "./chunk-3FMBEB3S.js";

// src/app/movies/movie-detail.component.spec.ts
var require_movie_detail_component_spec = __commonJS({
  "src/app/movies/movie-detail.component.spec.ts"(exports) {
    init_testing();
    init_router();
    init_esm();
    init_movie_detail_component();
    describe("MovieDetailComponent", () => {
      const routeParams = new BehaviorSubject(convertToParamMap({ id: "9999" }));
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [MovieDetailComponent],
          providers: [
            provideRouter([]),
            {
              provide: ActivatedRoute,
              useValue: { paramMap: routeParams.asObservable() }
            }
          ]
        }).compileComponents();
      }));
      it("shows a not-found message when the route id does not exist", () => {
        const fixture = TestBed.createComponent(MovieDetailComponent);
        fixture.detectChanges();
        expect(fixture.nativeElement.textContent).toContain("\u0424\u0438\u043B\u044C\u043C \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D");
      });
    });
  }
});
export default require_movie_detail_component_spec();
//# sourceMappingURL=spec-movie-detail.component.spec.js.map
