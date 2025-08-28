import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LowQuantityComponent } from './low-quantity.component';

describe('LowQuantityComponent', () => {
  let component: LowQuantityComponent;
  let fixture: ComponentFixture<LowQuantityComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LowQuantityComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LowQuantityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
