import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FaIconLibrary, FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faPlay } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-card-artist',
  standalone: true,
  imports: [FontAwesomeModule],
  templateUrl: './card-artist.component.html',
  styleUrl: './card-artist.component.scss'
})
export class CardArtistComponent implements OnInit {
  @Input() name!: string; 
  @Input() type: string = 'Artist';
  @Input() imageUrl!: string;
  @Input() artistId: string = '43ZHCT0cAZBISjO8DG9PnE';

  constructor(
    private router: Router,
    library: FaIconLibrary
  ) {
    library.addIcons(faPlay);
  }
  ngOnInit(): void {
    this.name = 'Elvis'
    this.imageUrl = 'https://i.scdn.co/image/ab67616d0000b273632b9f9adecfb42f35964656'
  }

  goToArtist() {
    this.router.navigate(['/begin/artist', this.artistId]);
  }
}
