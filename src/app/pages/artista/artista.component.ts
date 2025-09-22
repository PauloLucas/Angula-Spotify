import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import SpotifyWebApi from 'spotify-web-api-js';
import { ListCardAlbumsComponent } from '../../components/list-cards-albums/list-card-albums.component';
import { I_Album } from '../../interfaces/I_Album';

@Component({
  selector: 'app-artista',
  standalone: true,
  imports: [ListCardAlbumsComponent],
  templateUrl: './artista.component.html',
  styleUrl: './artista.component.scss'
})
export class ArtistaComponent implements OnInit {
  artistId: string;
  spotifyApi: SpotifyWebApi.SpotifyWebApiJs = null;

  artistName = 'Artist';
  artistImage = 'https://i.scdn.co/image/ab67616d0000b273632b9f9adecfb42f35964656';
  albums: I_Album[] = [];


  constructor(private route: ActivatedRoute) {
    this.spotifyApi = new SpotifyWebApi();
  }

  ngOnInit(): void {
    this.artistId = this.route.snapshot.paramMap.get('id')!;
    this.getArtistAlbums();
  }

  getArtistAlbums() {
    this.spotifyApi.getArtistAlbums(this.artistId).then(
      function (data) {
        console.log('Artist albums', data.items);
      },
      function (err) {
        console.error(err);
      }
    );
  }

  followArtist(): void {
    console.log(`Seguindo artista ${this.artistName} (id: ${this.artistId})`);
  }

}
