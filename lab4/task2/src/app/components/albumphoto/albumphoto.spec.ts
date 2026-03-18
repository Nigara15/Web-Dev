import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Albumphoto } from './albumphoto';

describe('Albumphoto', () => {
  let component: Albumphoto;
  let fixture: ComponentFixture<Albumphoto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Albumphoto]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Albumphoto);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
