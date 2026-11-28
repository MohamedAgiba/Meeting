import { Component } from '@angular/core';
import { UserList } from '../user-list/user-list';
import { User } from '../user.model';

// type User = {
//   id: number;
//   name: string;
//   role: string;
//   isActive: boolean;
// };

@Component({
  selector: 'app-parent',
  imports: [UserList],
  templateUrl: './parent.html',
  styleUrl: './parent.scss',
})
export class Parent {
  users: User[] = [
    { id: 1, name: 'Booda', role: 'kantalob', isActive: false },
    { id: 2, name: 'Hamada', role: 'shamam', isActive: false },
    { id: 3, name: 'Shorouk', role: 'batee5', isActive: false },
    { id: 4, name: 'Heba', role: 'Developer', isActive: true },
    { id: 5, name: 'Mohammed', role: 'Designer', isActive: false },
    { id: 6, name: 'Hassan', role: 'Manager', isActive: true },
  ];
}
