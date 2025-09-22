import { Component, inject } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faSpotify } from '@fortawesome/free-brands-svg-icons';
import { AuthService } from '../../core/auth.service';
import { SpotifyService } from '../../core/spotify.service';
import SpotifyWebApi from 'spotify-web-api-js';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FontAwesomeModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  faSpotify = faSpotify;
  spotifyApi: SpotifyWebApi.SpotifyWebApiJs = null;
  router = inject(Router);
  
  constructor(
    private authService: AuthService
  ) {
    this.spotifyApi = new SpotifyWebApi();
  }

  goLogin() {
    this.authService.getToken().subscribe({
      next: () => {
        console.log(sessionStorage.getItem('token'));
        this.spotifyApi.setAccessToken(sessionStorage.getItem('token'));

        this.spotifyApi.getArtist('43ZHCT0cAZBISjO8DG9PnE').then(
          function (data) {
            console.log('Artist albums', data);
          },
          function (err) {
            console.error(err);
          }
        );

        this.router.navigate(['/begin'])
        
      },
      error: (err) => {
        console.log(err)
      }
    });
  }
}
