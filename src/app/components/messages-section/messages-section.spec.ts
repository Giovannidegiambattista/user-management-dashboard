import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MessagesSection } from './messages-section';

describe('MessagesSection', () => {
  let component: MessagesSection;
  let fixture: ComponentFixture<MessagesSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MessagesSection],
    }).compileComponents();

    fixture = TestBed.createComponent(MessagesSection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
