import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import { BakeEntryComponent } from './bake-entry.component';

describe('BakeEntryComponent', () => {
  let component: BakeEntryComponent;
  let fixture: ComponentFixture<BakeEntryComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(BakeEntryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
