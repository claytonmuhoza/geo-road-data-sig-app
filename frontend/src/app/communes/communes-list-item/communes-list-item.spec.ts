import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommunesListItem } from './communes-list-item';

describe('CommunesListItem', () => {
  let component: CommunesListItem;
  let fixture: ComponentFixture<CommunesListItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommunesListItem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CommunesListItem);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
