import { Routes } from '@angular/router';
import { AlbumComponent } from './pages/album/album.component';
import { ArtistaComponent } from './pages/artista/artista.component';
import { GeneralComponent } from './pages/general/general.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  { path: 'login',
    loadComponent: () => import('./pages/login/login.component').then(c => c.LoginComponent),
    canMatch: [],
  },
  { path: 'begin',
    loadComponent: () => import('./pages/begin/begin.component').then(c => c.BeginComponent),
    children: [
      { path: '', component: GeneralComponent },
      { path: 'artist/:id', component: ArtistaComponent },
      { path: 'albums', component: AlbumComponent },
    ],
    canMatch: [],
  },
];
