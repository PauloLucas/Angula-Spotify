import { Component, OnInit } from '@angular/core';
import SpotifyWebApi from 'spotify-web-api-js';
import { HeaderComponent } from '../../components/header/header.component';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { CardArtistComponent } from '../../components/card-artist/card-artist.component';
import { ListCardComponent } from '../../components/list-card/list-card.component';
import { ListCardAlbumsComponent } from '../../components/list-cards-albums/list-card-albums.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-begin',
  standalone: true,
  imports: [
    HeaderComponent, 
    SidebarComponent, 
    RouterOutlet
  ],
  templateUrl: './begin.component.html',
  styleUrl: './begin.component.scss'
})
export class BeginComponent implements OnInit {
  spotifyApi: SpotifyWebApi.SpotifyWebApiJs = null;

  constructor() {
    this.spotifyApi = new SpotifyWebApi();
  }

  ngOnInit(): void {
    this.spotifyApi.getArtist('43ZHCT0cAZBISjO8DG9PnE').then(
      function (data) {
        console.log('Artist albums', data);
      },
      function (err) {
        console.error(err);
      }
    );
  }
}
