import { Component, Input, OnInit } from '@angular/core';
import { I_Artist } from '../../interfaces/I_Artist'
import { CommonModule } from '@angular/common';
import { CardAlbumComponent } from '../card-album/card-album.component';
import SpotifyWebApi from 'spotify-web-api-js';

@Component({
  selector: 'app-list-card-albums',
  standalone: true,
  imports: [CommonModule, CardAlbumComponent],
  templateUrl: './list-card-albums.component.html',
  styleUrl: './list-card-albums.component.scss'
})
export class ListCardAlbumsComponent implements OnInit {
  spotifyApi: SpotifyWebApi.SpotifyWebApiJs = null;
  
  @Input() cardName: string;
  @Input() artistId: string = '';

  constructor() {
    this.spotifyApi = new SpotifyWebApi();
  }

  ngOnInit(): void {
    this.getArtistaAlbums();
  }

  artists: I_Artist[] = [
    { name: 'Linkin Park', type: 'Artist', imageUrl: 'https://i.scdn.co/image/ab67616d0000b273632b9f9adecfb42f35964656' },
    { name: 'Metallica', type: 'Artist', imageUrl: 'https://i.scdn.co/image/ab67616d0000b273632b9f9adecfb42f35964656' },
    { name: 'Coldplay', type: 'Artist', imageUrl: 'https://i.scdn.co/image/ab67616d0000b273632b9f9adecfb42f35964656' }
  ];

  getArtistaAlbums(id: string = this.artistId) {
    this.spotifyApi.getArtistAlbums(id).then(
      function (data) {
        console.log('Artist albums', data);
      },
      function (err) {
        console.error(err);
      }
    );
  }
}
