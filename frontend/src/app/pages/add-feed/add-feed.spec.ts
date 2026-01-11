import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddFeed } from './add-feed';

describe('AddFeed', () => {
  let component: AddFeed;
  let fixture: ComponentFixture<AddFeed>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddFeed]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddFeed);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
