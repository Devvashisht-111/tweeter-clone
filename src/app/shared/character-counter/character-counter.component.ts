import { Component, Input } from '@angular/core';

@Component({

  selector: 'app-character-counter',

  templateUrl: './character-counter.component.html',

  styleUrls: ['./character-counter.component.css']

})

export class CharacterCounterComponent {

  @Input() current = 0;

  @Input() max = 160;

  get remaining(): number { return this.max - this.current; }

  get isWarning(): boolean { return this.remaining <= 20 && this.remaining > 0; }

  get isOver(): boolean { return this.remaining < 0; }

}
