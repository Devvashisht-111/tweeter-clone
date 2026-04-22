import { Component, Output, EventEmitter, Input } from '@angular/core';

@Component({

  selector: 'app-unfollow-confirm-dialog',

  templateUrl: './unfollow-confirm-dialog.component.html',

  styleUrls: ['./unfollow-confirm-dialog.component.css']

})

export class UnfollowConfirmDialogComponent {

  @Input() username = '';

  @Input() profilePictureUrl = '';

  @Output() confirmed = new EventEmitter<void>();

  @Output() cancelled = new EventEmitter<void>();


  confirm(): void {

    this.confirmed.emit();

  }

  cancel(): void {

    this.cancelled.emit();

  }

}