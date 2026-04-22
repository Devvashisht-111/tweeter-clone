import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FollowersListComponent } from './followers-list/followers-list.component';
import { FollowingListComponent } from './following-list/following-list.component';

const routes: Routes = [
  // With userId param (from profile page: /follow/followers/5)
  { path: 'followers/:userId', component: FollowersListComponent },
  { path: 'following/:userId', component: FollowingListComponent },
  // Without param (fallback: shows current user's lists)
  { path: 'followers', component: FollowersListComponent },
  { path: 'following', component: FollowingListComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FollowRoutingModule {}
