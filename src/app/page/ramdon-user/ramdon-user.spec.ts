import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RamdonUser } from './ramdon-user';

describe('RamdonUser', () => {
  let component: RamdonUser;
  let fixture: ComponentFixture<RamdonUser>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RamdonUser]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RamdonUser);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
