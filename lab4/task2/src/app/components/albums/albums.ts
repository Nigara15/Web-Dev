import { Component, OnInit } from '@angular/core';
import { AlbumService } from '../../services/album';
import { Album } from '../../models/album.model';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-albums',
  templateUrl: './albums.html',
  imports: [
    CommonModule,   // ← ОБЯЗАТЕЛЬНО
    RouterModule    // если используешь routerLink
  ],
})
export class AlbumsComponent implements OnInit {
  albums: Album[] = [];   // МАССИВ!!!
  loading = true;
  constructor(private albumService: AlbumService) {}
  ngOnInit(): void {
    this.albumService.getAlbums().subscribe(data => {
      this.albums = data;
      this.loading = false;
    });
  }
  deleteAlbum(id: number) {
    this.albumService.deleteAlbum(id).subscribe(() => {
      this.albums = this.albums.filter(album => album.id !== id);
    });
  }
}
