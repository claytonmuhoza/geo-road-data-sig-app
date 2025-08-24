import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommunesSearchForm } from './communes-search-form';

describe('CommunesSearchForm', () => {
  let component: CommunesSearchForm;
  let fixture: ComponentFixture<CommunesSearchForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommunesSearchForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CommunesSearchForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
