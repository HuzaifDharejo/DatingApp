import { configureAppTest } from '../../testing.spec-helper';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MemberCardsComponent } from './member-cards.component';

describe('MemberCardsComponent', () => {
  let component: MemberCardsComponent;
  let fixture: ComponentFixture<MemberCardsComponent>;

  beforeEach(configureAppTest);

  beforeEach(() => {
    fixture = TestBed.createComponent(MemberCardsComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('user', { id: 1, knownAs: 'Alex' });
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
