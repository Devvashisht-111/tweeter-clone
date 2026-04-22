import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserRoutingModule } from './user-routing.module';
import { ProfileComponent } from './profile/profile.component';
import { EditProfileComponent } from './edit-profile/edit-profile.component';
import { UserCardComponent } from './user-card/user-card.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TweetModule } from '../tweet/tweet.module';
import { FollowModule } from '../follow/follow.module';

@NgModule({
  declarations: [ProfileComponent, EditProfileComponent, UserCardComponent],
  imports: [CommonModule, UserRoutingModule, FormsModule, ReactiveFormsModule, TweetModule, FollowModule]
})
export class UserModule {}
