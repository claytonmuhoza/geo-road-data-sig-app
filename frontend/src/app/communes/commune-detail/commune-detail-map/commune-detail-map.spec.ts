import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommuneDetailMap } from './commune-detail-map';

describe('CommuneDetailMap', () => {
  let component: CommuneDetailMap;
  let fixture: ComponentFixture<CommuneDetailMap>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommuneDetailMap]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CommuneDetailMap);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
