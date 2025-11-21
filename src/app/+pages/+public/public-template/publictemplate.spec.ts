import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Publictemplate } from './publictemplate';

describe('Publictemplate', () => {
  let component: Publictemplate;
  let fixture: ComponentFixture<Publictemplate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Publictemplate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Publictemplate);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
