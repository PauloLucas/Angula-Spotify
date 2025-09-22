import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FaIconLibrary, FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faPlay } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-album-artist',
  standalone: true,
  imports: [FontAwesomeModule],
  templateUrl: './card-album.component.html',
  styleUrl: './card-album.component.scss'
})
export class CardAlbumComponent implements OnInit {
  @Input() name!: string; 
  @Input() type: string = 'Artist';
  @Input() imageUrl!: string;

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

  goToAlbum() {
    this.router.navigate(['begin/albums']);
  }
}
