import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import { LogBakePage } from './log-bake.page';

describe('LogBakePage', () => {
  let component: LogBakePage;
  let fixture: ComponentFixture<LogBakePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(LogBakePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
