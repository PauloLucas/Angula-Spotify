import { Component, Input, OnInit } from '@angular/core';
import { CardArtistComponent } from '../card-artist/card-artist.component';
import { I_Artist } from '../../interfaces/I_Artist'
import { CommonModule } from '@angular/common';
import SpotifyWebApi from 'spotify-web-api-js';

@Component({
  selector: 'app-list-card',
  standalone: true,
  imports: [CommonModule, CardArtistComponent],
  templateUrl: './list-card.component.html',
  styleUrl: './list-card.component.scss'
})
export class ListCardComponent implements OnInit {
  spotifyApi: SpotifyWebApi.SpotifyWebApiJs = null;

  @Input() artistId: string = '43ZHCT0cAZBISjO8DG9PnE';

  constructor() {
    this.spotifyApi = new SpotifyWebApi();
  }
  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }
  @Input() cardName: string;

  artists: I_Artist[] = [
    { name: 'Linkin Park', type: 'Artist', imageUrl: 'https://i.scdn.co/image/ab67616d0000b273632b9f9adecfb42f35964656' },
    { name: 'Metallica', type: 'Artist', imageUrl: 'https://i.scdn.co/image/ab67616d0000b273632b9f9adecfb42f35964656' },
    { name: 'Coldplay', type: 'Artist', imageUrl: 'https://i.scdn.co/image/ab67616d0000b273632b9f9adecfb42f35964656' }
  ];

  getArtistasGeral() {

  }
  getArtista(id: string = this.artistId) {
    this.spotifyApi.getCategories(id).then(
      function (data) {
        console.log('Artist albums', data);
      },
      function (err) {
        console.error(err);
      }
    );
  }
}
