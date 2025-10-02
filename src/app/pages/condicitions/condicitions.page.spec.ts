import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CondicitionsPage } from './condicitions.page';

describe('CondicitionsPage', () => {
  let component: CondicitionsPage;
  let fixture: ComponentFixture<CondicitionsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CondicitionsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
