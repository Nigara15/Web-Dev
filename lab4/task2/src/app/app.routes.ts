import { Routes, RouterModule } from '@angular/router';
import {NgModule} from '@angular/core';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { AlbumsComponent } from './components/albums/albums';
import { Albumdetail } from './components/albumdetail/albumdetail';
import { AlbumPhotosComponent } from './components/albumphoto/albumphoto';
import { UsersComponent } from './components/users/users';
import { UserDetailComponent } from './components/user-detail/user-detail';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  {path: 'about', component: About },
  { path: 'albums', component: AlbumsComponent },
  { path: 'albums/:id', component: Albumdetail },
  { path: 'albums/:id/photo', component: AlbumPhotosComponent },
  { path: 'users', component: UsersComponent},
  { path: 'users/:id', component: UserDetailComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
