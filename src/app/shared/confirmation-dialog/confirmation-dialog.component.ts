import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({

  selector: 'app-confirmation-dialog',

  templateUrl: './confirmation-dialog.component.html',

  styleUrls: ['./confirmation-dialog.component.css']

})

export class ConfirmationDialogComponent {

  @Input() title = 'Are you sure?';

  @Input() message = 'This action cannot be undone.';

  @Input() confirmText = 'Confirm';

  @Input() cancelText = 'Cancel';

  @Output() confirmed = new EventEmitter<void>();

  @Output() cancelled = new EventEmitter<void>();

  confirm(): void { this.confirmed.emit(); }

  cancel(): void { this.cancelled.emit(); }

}