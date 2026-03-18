import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user';
import { User } from '../../models/user.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-users',
  templateUrl: './users.html'
})
export class UsersComponent implements OnInit {

  users: User[] = [];
  loading = true;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.userService.getUsers().subscribe(data => {
      this.users = data;
      this.loading = false;
    });
  }
}
