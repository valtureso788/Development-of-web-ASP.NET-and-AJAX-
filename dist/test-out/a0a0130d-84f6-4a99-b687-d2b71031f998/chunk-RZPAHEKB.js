import {
  ActivatedRoute,
  MOVIES,
  RouterLink,
  init_movies,
  init_router
} from "./chunk-7BRXGROV.js";
import {
  Component,
  __decorate,
  init_core,
  init_tslib_es6
} from "./chunk-QPMD27OK.js";
import {
  __esm
} from "./chunk-3FMBEB3S.js";

// angular:jit:template:src\app\movies\movie-detail.component.html
var movie_detail_component_default;
var init_movie_detail_component = __esm({
  "angular:jit:template:src\\app\\movies\\movie-detail.component.html"() {
    movie_detail_component_default = `@if (movie; as selectedMovie) {\r
  <section class="detail-page">\r
    <a class="back-link" routerLink="/movies"><span aria-hidden="true">\u2190</span> \u041D\u0430\u0437\u0430\u0434</a>\r
\r
    <article class="detail-layout">\r
      <div\r
        class="detail-poster"\r
        [style.background]="selectedMovie.posterBackground"\r
        [style.--poster-accent]="selectedMovie.posterAccent"\r
        role="img"\r
        [attr.aria-label]="'\u041F\u043E\u0441\u0442\u0435\u0440 \u0444\u0438\u043B\u044C\u043C\u0430 \xAB' + selectedMovie.title + '\xBB'"\r
      >\r
        <span class="detail-poster-orbit" aria-hidden="true"></span>\r
        <span class="poster-kicker">\u041A\u0418\u041D\u041E\u0410\u0420\u0425\u0418\u0412 <span>\u2116 {{ selectedMovie.id }}</span></span>\r
        <span class="poster-wordmark">{{ selectedMovie.posterLabel }}</span>\r
        <span class="detail-poster-title">{{ selectedMovie.title }}</span>\r
        <span class="detail-poster-year">{{ selectedMovie.year }} <span>\xB7</span> {{ selectedMovie.genre }}</span>\r
      </div>\r
\r
      <div class="detail-copy">\r
        <div class="eyebrow"><span class="eyebrow-line"></span> \u0424\u0418\u041B\u042C\u041C \u0418\u0417 \u041A\u041E\u041B\u041B\u0415\u041A\u0426\u0418\u0418</div>\r
        <h1>{{ selectedMovie.title }}</h1>\r
        <p class="original-title">{{ selectedMovie.originalTitle }}</p>\r
\r
        <div class="metadata">\r
          <span>{{ selectedMovie.year }}</span>\r
          <span>{{ selectedMovie.genre }}</span>\r
          <span>{{ selectedMovie.duration }}</span>\r
          <span class="detail-rating">\u2605 {{ selectedMovie.rating }}</span>\r
        </div>\r
\r
        <div class="detail-divider"></div>\r
        <p class="synopsis">{{ selectedMovie.description }}</p>\r
\r
        <dl class="credits">\r
          <div>\r
            <dt>\u0420\u0435\u0436\u0438\u0441\u0441\u0451\u0440</dt>\r
            <dd>{{ selectedMovie.director }}</dd>\r
          </div>\r
          <div>\r
            <dt>\u041E\u0440\u0438\u0433\u0438\u043D\u0430\u043B\u044C\u043D\u043E\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435</dt>\r
            <dd>{{ selectedMovie.originalTitle }}</dd>\r
          </div>\r
        </dl>\r
\r
        <a class="catalog-button" routerLink="/movies">\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 <span>\u2197</span></a>\r
      </div>\r
    </article>\r
  </section>\r
} @else {\r
  <section class="not-found">\r
    <div class="eyebrow"><span class="eyebrow-line"></span> \u0421\u0422\u0420\u0410\u041D\u0418\u0426\u0410 \u041D\u0415 \u041D\u0410\u0419\u0414\u0415\u041D\u0410</div>\r
    <h1>\u0424\u0438\u043B\u044C\u043C \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D</h1>\r
    <p>\u0412 \u043A\u0430\u0442\u0430\u043B\u043E\u0433\u0435 \u043D\u0435\u0442 \u0444\u0438\u043B\u044C\u043C\u0430 \u0441 \u0442\u0430\u043A\u0438\u043C \u043D\u043E\u043C\u0435\u0440\u043E\u043C.</p>\r
    <a class="catalog-button" routerLink="/movies">\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u0432 \u043A\u0430\u0442\u0430\u043B\u043E\u0433 <span>\u2197</span></a>\r
  </section>\r
}\r
`;
  }
});

// angular:jit:style:src\app\movies\movie-detail.component.css
var movie_detail_component_default2;
var init_movie_detail_component2 = __esm({
  "angular:jit:style:src\\app\\movies\\movie-detail.component.css"() {
    movie_detail_component_default2 = '/* src/app/movies/movie-detail.component.css */\n.detail-page {\n  width: min(970px, calc(100% - 48px));\n  margin: 0 auto;\n  padding: 44px 0 90px;\n}\n.back-link {\n  display: inline-flex;\n  align-items: center;\n  gap: 9px;\n  margin-bottom: 34px;\n  color: var(--muted);\n  font-size: 13px;\n  text-decoration: none;\n  transition: color 160ms ease;\n}\n.back-link:hover {\n  color: var(--accent);\n}\n.back-link span {\n  color: var(--accent);\n  font-size: 18px;\n}\n.detail-layout {\n  display: grid;\n  grid-template-columns: minmax(260px, 0.82fr) minmax(0, 1.18fr);\n  align-items: center;\n  gap: clamp(36px, 7vw, 82px);\n}\n.detail-poster {\n  position: relative;\n  display: flex;\n  aspect-ratio: 0.72;\n  overflow: hidden;\n  flex-direction: column;\n  justify-content: flex-end;\n  border-radius: 9px;\n  isolation: isolate;\n  padding: 28px;\n  color: #fffaf0;\n  box-shadow: 0 24px 50px rgb(42 35 25 / 18%);\n}\n.detail-poster::before {\n  position: absolute;\n  z-index: -1;\n  border: 1px solid rgb(255 255 255 / 28%);\n  border-radius: 50%;\n  content: "";\n  inset: 17px;\n}\n.detail-poster::after {\n  position: absolute;\n  z-index: -1;\n  background:\n    linear-gradient(\n      180deg,\n      transparent 25%,\n      rgb(12 17 20 / 68%) 100%);\n  content: "";\n  inset: 0;\n}\n.detail-poster-orbit {\n  position: absolute;\n  z-index: -1;\n  top: 25%;\n  right: -15%;\n  width: 90%;\n  aspect-ratio: 1;\n  border: 1px solid rgb(255 255 255 / 40%);\n  border-radius: 50%;\n  box-shadow: 0 0 0 28px rgb(255 255 255 / 6%), 0 0 0 58px rgb(255 255 255 / 5%);\n}\n.poster-kicker {\n  position: absolute;\n  top: 34px;\n  right: 39px;\n  left: 39px;\n  display: flex;\n  justify-content: space-between;\n  font-size: 9px;\n  letter-spacing: 0.13em;\n}\n.poster-wordmark {\n  max-width: 80%;\n  margin-bottom: auto;\n  padding-top: 49%;\n  color: var(--poster-accent, #f3cf91);\n  font-family:\n    "Playfair Display",\n    Georgia,\n    serif;\n  font-size: clamp(15px, 2vw, 22px);\n  font-weight: 700;\n  line-height: 1.2;\n  white-space: pre-line;\n}\n.detail-poster-title {\n  margin-bottom: 11px;\n  font-family:\n    "Playfair Display",\n    Georgia,\n    serif;\n  font-size: clamp(30px, 4vw, 49px);\n  font-weight: 700;\n  line-height: 1.02;\n  text-wrap: pretty;\n}\n.detail-poster-year {\n  font-size: 10px;\n  letter-spacing: 0.12em;\n}\n.detail-poster-year span {\n  margin-inline: 5px;\n}\n.detail-copy .eyebrow,\n.not-found .eyebrow {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  margin-bottom: 17px;\n  color: var(--accent);\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.16em;\n}\n.eyebrow-line {\n  width: 22px;\n  height: 1px;\n  background: currentColor;\n}\n.detail-copy h1,\n.not-found h1 {\n  margin: 0;\n  font-family:\n    "Playfair Display",\n    Georgia,\n    serif;\n  font-size: clamp(38px, 5vw, 58px);\n  font-weight: 500;\n  letter-spacing: -0.035em;\n  line-height: 1.08;\n}\n.original-title {\n  margin: 10px 0 0;\n  color: var(--muted);\n  font-family:\n    "Playfair Display",\n    Georgia,\n    serif;\n  font-size: 17px;\n  font-style: italic;\n}\n.metadata {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 10px;\n  margin-top: 27px;\n}\n.metadata > span:not(.detail-rating) {\n  border: 1px solid var(--line);\n  border-radius: 20px;\n  padding: 7px 11px;\n  color: #5d5b55;\n  font-size: 11px;\n}\n.detail-rating {\n  color: var(--accent);\n  font-size: 13px;\n  font-weight: 700;\n}\n.detail-divider {\n  width: 100%;\n  height: 1px;\n  margin: 26px 0 22px;\n  background: var(--line);\n}\n.synopsis {\n  margin: 0;\n  color: #55544f;\n  font-size: 14px;\n  line-height: 1.85;\n}\n.credits {\n  display: grid;\n  gap: 17px;\n  margin: 27px 0 0;\n}\n.credits div {\n  display: grid;\n  grid-template-columns: 145px 1fr;\n  gap: 12px;\n}\n.credits dt {\n  color: var(--muted);\n  font-size: 12px;\n}\n.credits dd {\n  margin: 0;\n  font-size: 12px;\n  font-weight: 600;\n}\n.catalog-button {\n  display: inline-flex;\n  min-height: 48px;\n  align-items: center;\n  justify-content: space-between;\n  gap: 22px;\n  margin-top: 32px;\n  border-radius: 6px;\n  background: var(--accent);\n  padding: 0 18px;\n  color: #fffaf0;\n  font-size: 12px;\n  font-weight: 600;\n  text-decoration: none;\n  transition: background 160ms ease;\n}\n.catalog-button:hover {\n  background: var(--accent-dark);\n}\n.catalog-button span {\n  font-size: 17px;\n}\n.not-found {\n  display: flex;\n  min-height: 65vh;\n  align-items: center;\n  flex-direction: column;\n  justify-content: center;\n  padding: 60px 24px;\n  text-align: center;\n}\n.not-found .eyebrow {\n  justify-content: center;\n}\n.not-found h1 {\n  font-size: clamp(38px, 6vw, 58px);\n}\n.not-found > p {\n  margin: 14px 0 0;\n  color: var(--muted);\n  font-size: 14px;\n}\n@media (max-width: 680px) {\n  .detail-page {\n    width: min(470px, calc(100% - 36px));\n    padding: 30px 0 64px;\n  }\n  .detail-layout {\n    grid-template-columns: 1fr;\n    gap: 34px;\n  }\n  .detail-poster {\n    width: min(100%, 350px);\n    margin-inline: auto;\n  }\n  .detail-copy h1 {\n    font-size: 43px;\n  }\n}\n/*# sourceMappingURL=movie-detail.component.css.map */\n';
  }
});

// src/app/movies/movie-detail.component.ts
var MovieDetailComponent;
var init_movie_detail_component3 = __esm({
  "src/app/movies/movie-detail.component.ts"() {
    "use strict";
    init_tslib_es6();
    init_movie_detail_component();
    init_movie_detail_component2();
    init_core();
    init_router();
    init_movies();
    MovieDetailComponent = class MovieDetailComponent2 {
      route;
      movie;
      constructor(route) {
        this.route = route;
        this.route.paramMap.subscribe((params) => {
          const id = Number(params.get("id"));
          this.movie = MOVIES.find((item) => item.id === id);
        });
      }
      static ctorParameters = () => [
        { type: ActivatedRoute }
      ];
    };
    MovieDetailComponent = __decorate([
      Component({
        selector: "app-movie-detail",
        imports: [RouterLink],
        template: movie_detail_component_default,
        styles: [movie_detail_component_default2]
      })
    ], MovieDetailComponent);
  }
});

export {
  MovieDetailComponent,
  init_movie_detail_component3 as init_movie_detail_component
};
//# sourceMappingURL=chunk-RZPAHEKB.js.map
