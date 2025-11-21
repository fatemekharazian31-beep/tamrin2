import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Shoppingcartpage } from './shoppingcartpage';

describe('Shoppingcartpage', () => {
  let component: Shoppingcartpage;
  let fixture: ComponentFixture<Shoppingcartpage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Shoppingcartpage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Shoppingcartpage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
