import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({

  selector: 'app-success-alert',

  templateUrl: './success-alert.component.html',

  styleUrls: ['./success-alert.component.css']

})

export class SuccessAlertComponent {

  @Input() message = 'Operation successful!';

  @Output() closed = new EventEmitter<void>();

  close(): void { this.closed.emit(); }

}
