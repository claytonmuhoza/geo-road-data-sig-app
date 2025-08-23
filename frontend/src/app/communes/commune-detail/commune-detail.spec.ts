import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommuneDetail } from './commune-detail';

describe('CommuneDetail', () => {
  let component: CommuneDetail;
  let fixture: ComponentFixture<CommuneDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommuneDetail]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CommuneDetail);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
