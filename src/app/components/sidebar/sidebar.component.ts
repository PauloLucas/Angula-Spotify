import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FaIconLibrary, FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faBook, faBroadcastTower, faHome, faList, faTicketAlt } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [FontAwesomeModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {
  
  constructor(
    private router: Router,
    library: FaIconLibrary
  ) {
      library.addIcons(faHome, faList, faBroadcastTower, faTicketAlt, faBook);
    }

    goToHome() {
      this.router.navigate(['begin']);
    }
}
