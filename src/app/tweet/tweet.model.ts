import { NgModule } from '@angular/core';

import { CommonModule } from '@angular/common';

import { RouterModule, Routes } from '@angular/router';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { TweetComposerComponent } from './tweet-composer/tweet-composer.component';

import { TweetListComponent } from './tweet-list/tweet-list.component';

import { TweetCardComponent } from './tweet-card/tweet-card.component';

import { TweetDetailComponent } from './tweet-detail/tweet-detail.component';

const routes: Routes = [

    { path: '', component: TweetListComponent },

    { path: ':id', component: TweetDetailComponent }

];

@NgModule({

    declarations: [

        TweetComposerComponent,

        TweetListComponent,

        TweetCardComponent,

        TweetDetailComponent

    ],

    imports: [

        CommonModule,

        FormsModule,

        ReactiveFormsModule,

        RouterModule.forChild(routes)

    ],

    exports: [

        TweetComposerComponent,

        TweetListComponent,

        TweetCardComponent

    ]

})

export class TweetModule { }