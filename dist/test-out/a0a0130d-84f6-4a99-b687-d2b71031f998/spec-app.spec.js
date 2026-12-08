import {
  MovieDetailComponent,
  init_movie_detail_component
} from "./chunk-RZPAHEKB.js";
import {
  MoviesPageComponent,
  init_movies_page_component
} from "./chunk-UT35CBKY.js";
import {
  RouterLink,
  RouterOutlet,
  init_router,
  provideRouter
} from "./chunk-7BRXGROV.js";
import {
  Component,
  TestBed,
  __decorate,
  init_core,
  init_testing,
  init_tslib_es6
} from "./chunk-QPMD27OK.js";
import {
  __async,
  __commonJS,
  __esm
} from "./chunk-3FMBEB3S.js";

// angular:jit:template:src\app\app.html
var app_default;
var init_app = __esm({
  "angular:jit:template:src\\app\\app.html"() {
    app_default = '<div class="app-shell">\r\n  <header class="site-header">\r\n    <a class="brand" routerLink="/movies" aria-label="\u041A\u0438\u043D\u043E\u0430\u0440\u0445\u0438\u0432 \u2014 \u043D\u0430 \u0433\u043B\u0430\u0432\u043D\u0443\u044E">\r\n      <span class="brand-mark" aria-hidden="true">\u041A</span>\r\n      <span>\u041A\u0418\u041D\u041E\u0410\u0420\u0425\u0418\u0412</span>\r\n    </a>\r\n    <nav aria-label="\u041E\u0441\u043D\u043E\u0432\u043D\u0430\u044F \u043D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u044F">\r\n      <a routerLink="/movies" routerLinkActive="active" ariaCurrentWhenActive="page">\u0424\u0438\u043B\u044C\u043C\u044B</a>\r\n      <span class="nav-note">\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F \u0434\u043B\u044F \u0432\u0435\u0447\u0435\u0440\u0430</span>\r\n    </nav>\r\n  </header>\r\n\r\n  <main>\r\n    <router-outlet />\r\n  </main>\r\n\r\n  <footer class="site-footer">\r\n    <span>\u041A\u0418\u041D\u041E\u0410\u0420\u0425\u0418\u0412 <span class="footer-dot">\xB7</span> \u0412\u0410\u0428 \u0421\u041B\u0415\u0414\u0423\u042E\u0429\u0418\u0419 \u0424\u0418\u041B\u042C\u041C \u0423\u0416\u0415 \u0417\u0414\u0415\u0421\u042C</span>\r\n    <span>\u041A\u0443\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u0430\u044F \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F \xB7 2025</span>\r\n  </footer>\r\n</div>\r\n';
  }
});

// angular:jit:style:src\app\app.css
var app_default2;
var init_app2 = __esm({
  "angular:jit:style:src\\app\\app.css"() {
    app_default2 = "/* src/app/app.css */\n:host {\n  display: block;\n  min-height: 100vh;\n}\n.app-shell {\n  display: flex;\n  min-height: 100vh;\n  flex-direction: column;\n}\n.site-header,\n.site-footer {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding-inline: clamp(24px, 7vw, 112px);\n}\n.site-header {\n  min-height: 82px;\n  border-bottom: 1px solid var(--line);\n}\n.brand,\n.site-header nav {\n  display: flex;\n  align-items: center;\n}\n.brand {\n  gap: 12px;\n  color: var(--ink);\n  font-size: 13px;\n  font-weight: 800;\n  letter-spacing: 0.16em;\n  text-decoration: none;\n}\n.brand-mark {\n  display: grid;\n  width: 34px;\n  height: 34px;\n  place-items: center;\n  border-radius: 50%;\n  background: var(--accent);\n  color: #fffaf0;\n  font-family: Georgia, serif;\n  font-size: 19px;\n  letter-spacing: 0;\n}\n.site-header nav {\n  gap: 30px;\n  color: var(--muted);\n  font-size: 13px;\n}\n.site-header nav a {\n  color: inherit;\n  text-decoration: none;\n}\n.site-header nav a.active {\n  color: var(--ink);\n  font-weight: 700;\n}\n.nav-note {\n  border-left: 1px solid var(--line);\n  padding-left: 30px;\n}\n.app-shell > main {\n  flex: 1;\n}\n.site-footer {\n  min-height: 68px;\n  border-top: 1px solid var(--line);\n  color: var(--muted);\n  font-size: 10px;\n  letter-spacing: 0.09em;\n}\n.footer-dot {\n  padding-inline: 5px;\n  color: var(--accent);\n}\n@media (max-width: 600px) {\n  .site-header {\n    min-height: 70px;\n    padding-inline: 20px;\n  }\n  .nav-note {\n    display: none;\n  }\n  .site-footer {\n    align-items: flex-start;\n    flex-direction: column;\n    justify-content: center;\n    gap: 8px;\n    padding: 16px 20px;\n    line-height: 1.5;\n  }\n}\n/*# sourceMappingURL=app.css.map */\n";
  }
});

// src/app/app.ts
var App;
var init_app3 = __esm({
  "src/app/app.ts"() {
    "use strict";
    init_tslib_es6();
    init_app();
    init_app2();
    init_core();
    init_router();
    App = class App2 {
    };
    App = __decorate([
      Component({
        selector: "app-root",
        imports: [RouterLink, RouterOutlet],
        template: app_default,
        styles: [app_default2]
      })
    ], App);
  }
});

// src/app/app.routes.ts
var routes;
var init_app_routes = __esm({
  "src/app/app.routes.ts"() {
    "use strict";
    init_movie_detail_component();
    init_movies_page_component();
    routes = [
      { path: "", pathMatch: "full", redirectTo: "movies" },
      { path: "movies", component: MoviesPageComponent },
      { path: "movies/:id", component: MovieDetailComponent },
      { path: "**", redirectTo: "movies" }
    ];
  }
});

// src/app/app.spec.ts
var require_app_spec = __commonJS({
  "src/app/app.spec.ts"(exports) {
    init_testing();
    init_router();
    init_app3();
    init_app_routes();
    describe("App", () => {
      beforeEach(() => __async(null, null, function* () {
        yield TestBed.configureTestingModule({
          imports: [App],
          providers: [provideRouter(routes)]
        }).compileComponents();
      }));
      it("should create the app", () => {
        const fixture = TestBed.createComponent(App);
        const app = fixture.componentInstance;
        expect(app).toBeTruthy();
      });
      it("should render the catalog brand and router outlet", () => {
        const fixture = TestBed.createComponent(App);
        fixture.detectChanges();
        const compiled = fixture.nativeElement;
        expect(compiled.querySelector(".brand")?.textContent).toContain("\u041A\u0418\u041D\u041E\u0410\u0420\u0425\u0418\u0412");
        expect(compiled.querySelector("router-outlet")).toBeTruthy();
      });
    });
  }
});
export default require_app_spec();
//# sourceMappingURL=spec-app.spec.js.map
