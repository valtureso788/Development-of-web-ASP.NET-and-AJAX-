import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { MovieDetailComponent } from './movie-detail.component';

describe('MovieDetailComponent', () => {
  const routeParams = new BehaviorSubject(convertToParamMap({ id: '9999' }));

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovieDetailComponent],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: routeParams.asObservable() },
        },
      ],
    }).compileComponents();
  });

  it('shows a not-found message when the route id does not exist', () => {
    const fixture = TestBed.createComponent(MovieDetailComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Фильм не найден');
  });
});
