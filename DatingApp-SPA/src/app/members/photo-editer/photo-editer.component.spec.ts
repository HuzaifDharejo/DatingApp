import { configureAppTest } from '../../testing.spec-helper';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PhotoEditerComponent } from './photo-editer.component';

describe('PhotoEditerComponent', () => {
  let component: PhotoEditerComponent;
  let fixture: ComponentFixture<PhotoEditerComponent>;

  beforeEach(configureAppTest);

  beforeEach(() => {
    fixture = TestBed.createComponent(PhotoEditerComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('photos', []);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
