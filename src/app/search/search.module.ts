import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SearchBarComponent } from './search-bar/search-bar.component';
import { SearchUsersComponent } from './search-users/search-users.component';
import { SearchTweetsComponent } from './search-tweets/search-tweets.component';
import { SearchFiltersComponent } from './search-filters/search-filters.component';
import { TweetModule } from '../tweet/tweet.module';

const routes: Routes = [
  {
    path: '',
    component: SearchBarComponent,
    children: [
      { path: '', redirectTo: 'users', pathMatch: 'full' },
      { path: 'users', component: SearchUsersComponent },
      { path: 'tweets', component: SearchTweetsComponent }
    ]
  }
];

@NgModule({
  declarations: [SearchBarComponent, SearchUsersComponent, SearchTweetsComponent, SearchFiltersComponent],
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule.forChild(routes), TweetModule],
  exports: [SearchBarComponent]
})
export class SearchModule {}
