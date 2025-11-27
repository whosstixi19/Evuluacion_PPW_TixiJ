import { TestBed } from '@angular/core/testing';

import { GestioRamdonUser } from './gestio-ramdon-user';

describe('GestioRamdonUser', () => {
  let service: GestioRamdonUser;

  beforeEach(async () => {
    await TestBed.configureTestingModule({})

    service = TestBed.inject(GestioRamdonUser);
  });

  it('should create', () => {
    expect(service).toBeTruthy();
  });
});
