import { Component, Input, TemplateRef } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { User } from '../user.model';

@Component({
  selector: 'app-user-list',
  imports: [NgTemplateOutlet],
  templateUrl: './user-list.html',
  styleUrl: './user-list.scss',
})
export class UserList {
  @Input() users: User[] = [];
  @Input() userTemplate!: TemplateRef<{ $implicit: User; index: number }>;
}

