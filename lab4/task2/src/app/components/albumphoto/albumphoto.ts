import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AlbumService } from '../../services/album';
import { Photo } from '../../models/photo.model';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-album-photos',
  templateUrl: './albumphoto.html',
  imports: [CommonModule]
})
export class AlbumPhotosComponent implements OnInit {

  photos: Photo[] = [];

  constructor(
    private route: ActivatedRoute,
    private albumService: AlbumService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.albumService.getAlbumPhotos(id).subscribe(data => {
      this.photos = data;
    });
  }
}
