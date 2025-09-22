import { Component } from '@angular/core';
import { ListCardComponent } from '../../components/list-card/list-card.component';
import { ListCardAlbumsComponent } from '../../components/list-cards-albums/list-card-albums.component';

@Component({
  selector: 'app-general',
  standalone: true,
  imports: [ListCardComponent, ListCardAlbumsComponent],
  templateUrl: './general.component.html',
  styleUrl: './general.component.scss'
})
export class GeneralComponent {

}
