import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TweetDetailComponent } from './tweet-detail/tweet-detail.component';
import { TweetModule } from './tweet.module';

const routes: Routes = [
  { path: ':id', component: TweetDetailComponent }
];

@NgModule({
  imports: [TweetModule, RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TweetRoutingModule {}
