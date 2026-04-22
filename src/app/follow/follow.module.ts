import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { FollowRoutingModule } from './follow-routing.module';
import { FollowButtonComponent } from './follow-button/follow-button.component';
import { UnfollowConfirmDialogComponent } from './unfollow-confirm-dialog/unfollow-confirm-dialog.component';
import { FollowersListComponent } from './followers-list/followers-list.component';
import { FollowingListComponent } from './following-list/following-list.component';

@NgModule({
  declarations: [
    FollowButtonComponent,
    UnfollowConfirmDialogComponent,
    FollowersListComponent,
    FollowingListComponent
  ],
  imports: [CommonModule, FormsModule, RouterModule, FollowRoutingModule],
  exports: [FollowButtonComponent, UnfollowConfirmDialogComponent]
})
export class FollowModule {}
