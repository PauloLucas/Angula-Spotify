import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, tap } from 'rxjs';
import { ConfigSpotify } from '../../enviroments/enviroment';
import SpotifyWebApi from 'spotify-web-api-js';


@Injectable({ providedIn: 'root' })
export class AuthService {
  spotifyApi: SpotifyWebApi.SpotifyWebApiJs = null;

  constructor(private http: HttpClient) {}

  getToken() {
    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded',
      Authorization: 'Basic ' + btoa(`${ConfigSpotify.clientId}:${ConfigSpotify.clientSecret}`),
    });
    
    const body = 'grant_type=client_credentials';

    return this.http.post('https://accounts.spotify.com/api/token', body, { headers }).pipe(
      tap((res: any) => {
        sessionStorage.setItem('token', res.access_token);
        sessionStorage.setItem('token_expiry', (Date.now() + res.expires_in * 1000).toString());
      })
    );
    
  }
}
