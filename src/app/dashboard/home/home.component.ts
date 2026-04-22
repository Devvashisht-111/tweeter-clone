import { Component } from '@angular/core';

@Component({

  selector: 'app-home',

  templateUrl: './home.component.html',

  styleUrls: ['./home.component.css']

})

export class HomeComponent {

  activeTab: 'for-you' | 'following' = 'for-you';

  setTab(tab: 'for-you' | 'following'): void {

    this.activeTab = tab;

  }

}
