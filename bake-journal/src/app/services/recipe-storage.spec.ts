import { TestBed } from '@angular/core/testing';

import { RecipeStorage } from './recipe-storage';

describe('RecipeStorage', () => {
  let service: RecipeStorage;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RecipeStorage);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
