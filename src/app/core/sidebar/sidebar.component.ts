import { Component } from '@angular/core';

import { Router } from '@angular/router';

@Component({

  selector: 'app-sidebar',

  templateUrl: './sidebar.component.html',

  styleUrls: ['./sidebar.component.css']

})

export class SidebarComponent {

  navLinks = [

    { label: 'Home', route: '/dashboard/home', icon: '🏠' },

    { label: 'Search', route: '/search', icon: '🔍' },

    { label: 'Notifications', route: '/notifications', icon: '🔔' },

    { label: 'Messages', route: '/messages', icon: '✉️' },

    { label: 'Profile', route: '/user/placeholder', icon: '👤' }

  ];

  constructor(private readonly router: Router) {
    const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
    if (user?.id) {
      this.navLinks[4].route=`/user/${user.id}`;
    }
   }

  logout(): void {

    localStorage.clear();

    this.router.navigate(['/auth/login']);

  }

}
