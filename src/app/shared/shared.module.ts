import { NgModule } from '@angular/core';

import { CommonModule } from '@angular/common';

import { RouterModule } from '@angular/router';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { ConfirmationDialogComponent } from './confirmation-dialog/confirmation-dialog.component';

import { ErrorMessageComponent } from './error-message/error-message.component';
import { SuccessAlertComponent } from './success-alert/success-alert.component';

import { PaginationComponent } from './pagination/pagination.component';

import { CharacterCounterComponent } from './character-counter/character-counter.component';

@NgModule({

  declarations: [

    ConfirmationDialogComponent,

    ErrorMessageComponent,

    SuccessAlertComponent,

    PaginationComponent,

    CharacterCounterComponent

  ],

  imports: [

    CommonModule,

    RouterModule,

    FormsModule,

    ReactiveFormsModule

  ],

  exports: [

    CommonModule,

    RouterModule,

    FormsModule,

    ReactiveFormsModule,

    ConfirmationDialogComponent,

    ErrorMessageComponent,

    SuccessAlertComponent,

    PaginationComponent,

    CharacterCounterComponent

  ]

})

export class SharedModule { }


