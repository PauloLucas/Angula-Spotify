import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FontAwesomeModule, FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faSpotify } from '@fortawesome/free-brands-svg-icons';
import { faBell, faMicrophone } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [FontAwesomeModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {

  constructor(
    library: FaIconLibrary,
    private router: Router
  ) {
    library.addIcons(faSpotify, faBell, faMicrophone);
  }

  goToLogin() {
    this.router.navigate(['']);
  }
}
