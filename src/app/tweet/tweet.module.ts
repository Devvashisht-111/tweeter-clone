import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { TweetCardComponent } from './tweet-card/tweet-card.component';
import { TweetListComponent } from './tweet-list/tweet-list.component';
import { TweetDetailComponent } from './tweet-detail/tweet-detail.component';
import { TweetComposerComponent } from './tweet-composer/tweet-composer.component';

// NOTE: No routes registered here. TweetModule is a shared component library.
// Routes for /tweet/:id are registered in app-routing via tweet-routing.module.ts

@NgModule({
  declarations: [TweetCardComponent, TweetListComponent, TweetDetailComponent, TweetComposerComponent],
  imports: [CommonModule, FormsModule, RouterModule],
  exports: [TweetCardComponent, TweetComposerComponent, TweetListComponent, TweetDetailComponent]
})
export class TweetModule {}
