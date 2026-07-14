import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoosePalletComponent } from './loose-pallet.component';

describe('LoosePalletComponent', () => {
  let component: LoosePalletComponent;
  let fixture: ComponentFixture<LoosePalletComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LoosePalletComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LoosePalletComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
