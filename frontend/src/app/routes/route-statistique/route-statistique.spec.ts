import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RouteStatistique } from './route-statistique';

describe('RouteStatistique', () => {
  let component: RouteStatistique;
  let fixture: ComponentFixture<RouteStatistique>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouteStatistique]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RouteStatistique);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
