import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { I_Track } from '../../interfaces/I_Track'

@Component({
  selector: 'app-album',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './album.component.html',
  styleUrl: './album.component.scss'
})
export class AlbumComponent implements OnInit {

  albumId!: string;
  albumTitle = 'Album Title';
  artistName = 'Artist Name';
  albumCover = 'https://i.scdn.co/image/ab67616d0000b273632b9f9adecfb42f35964656';

  tracks: I_Track[] = [];

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.albumId = this.route.snapshot.paramMap.get('id')!;

    // mock de dados
    this.albumTitle = 'Best of Elvis';
    this.artistName = 'Elvis Presley';
    this.albumCover = 'https://i.scdn.co/image/ab67616d0000b273632b9f9adecfb42f35964656';
    this.tracks = [
      { id: '1', title: 'Jailhouse Rock', duration: '3:00', year: '1957' },
      { id: '2', title: 'Can’t Help Falling in Love', duration: '3:15', year: '1961' },
      { id: '3', title: 'Suspicious Minds', duration: '4:20', year: '1969' },
      { id: '4', title: 'Hound Dog', duration: '2:10', year: '1956' },
    ];
  }


}
