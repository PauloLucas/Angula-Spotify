import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, switchMap } from 'rxjs';
import { AuthService } from './auth.service';
import { ConfigSpotify } from '../../enviroments/enviroment';
import SpotifyWebApi from 'spotify-web-api-js';

@Injectable({ providedIn: 'root' })
export class SpotifyService {
  // private apiUrl = '/api/v1';
  // private apiUrl = 'https://api.spotify.com/v1';

  spotifyApi: SpotifyWebApi.SpotifyWebApiJs = null;

  constructor(
    private http: HttpClient, 
    private auth: AuthService,
  ) {
    this.spotifyApi = new SpotifyWebApi();
  }

  definirTokenAcesso() {
    console.log(sessionStorage.getItem('token'));
  }

  async initUser() {
    console.log(this.spotifyApi.getMe());
  }

}
