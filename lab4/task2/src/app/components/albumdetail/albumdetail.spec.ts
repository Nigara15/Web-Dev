import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Albumdetail } from './albumdetail';

describe('Albumdetail', () => {
  let component: Albumdetail;
  let fixture: ComponentFixture<Albumdetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Albumdetail]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Albumdetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
