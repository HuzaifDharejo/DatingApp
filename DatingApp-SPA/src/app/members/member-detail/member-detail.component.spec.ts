import { configureAppTest } from '../../testing.spec-helper';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MemberDetailComponent } from './member-detail.component';

describe('MemberDetailComponent', () => {
  let component: MemberDetailComponent;
  let fixture: ComponentFixture<MemberDetailComponent>;

  beforeEach(configureAppTest);

  beforeEach(() => {
    fixture = TestBed.createComponent(MemberDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('switches the displayed photo when a thumbnail is selected', () => {
    component.user.photos = [1, 2].map(id => ({
      id, url: 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=',
      discription: 'Photo ' + id, dateAdded: new Date(), isMain: id === 1
    }));
    fixture.detectChanges();
    const gallery = fixture.nativeElement;
    gallery.querySelectorAll('button[aria-pressed]')[1].click();
    fixture.detectChanges();
    expect(gallery.querySelector('img.img-fluid').alt).toBe('Photo 2');
  });
});
