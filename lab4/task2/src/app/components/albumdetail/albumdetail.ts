import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router,RouterModule } from '@angular/router';
import { AlbumService } from '../../services/album';
import { Album } from '../../models/album.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-albumdetail',
  templateUrl: './albumdetail.html',
  standalone: true,
  imports: [FormsModule,RouterModule,CommonModule],
})
export class Albumdetail implements OnInit {

  album!: Album;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private albumService: AlbumService
  ) {}
  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.albumService.getAlbum(id).subscribe(data => {
      this.album = data;
    });
  }
  save() {
    this.albumService.updateAlbum(this.album).subscribe();
  }
  goBack() {
    this.router.navigate(['/albums']);
  }
}
