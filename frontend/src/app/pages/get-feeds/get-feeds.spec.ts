import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetFeeds } from './get-feeds';

describe('GetFeeds', () => {
  let component: GetFeeds;
  let fixture: ComponentFixture<GetFeeds>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GetFeeds]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GetFeeds);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
