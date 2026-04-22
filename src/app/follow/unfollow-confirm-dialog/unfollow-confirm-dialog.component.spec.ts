import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnfollowConfirmDialogComponent } from './unfollow-confirm-dialog.component';

describe('UnfollowConfirmDialogComponent', () => {
  let component: UnfollowConfirmDialogComponent;
  let fixture: ComponentFixture<UnfollowConfirmDialogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UnfollowConfirmDialogComponent]
    });
    fixture = TestBed.createComponent(UnfollowConfirmDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
