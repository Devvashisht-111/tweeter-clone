import { Component } from '@angular/core';

import { Router } from '@angular/router';

import { AuthService } from 'src/app/auth/auth.service';

@Component({

  selector: 'app-navbar',

  templateUrl: './navbar.component.html',

  styleUrls: ['./navbar.component.css']

})

export class NavbarComponent {

  constructor(private readonly router: Router, private readonly authService: AuthService) { }

  logout(): void {

    this.authService.logout();

    this.router.navigate(['/auth/login']);

  }

}
