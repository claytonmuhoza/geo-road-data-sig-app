import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Communes } from './communes';

describe('Communes', () => {
  let component: Communes;
  let fixture: ComponentFixture<Communes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Communes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Communes);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
