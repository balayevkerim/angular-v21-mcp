import { Component } from '@angular/core';
import { UsersFilterComponent } from './components/users-filter/users-filter.component';
import { UsersListComponent } from './components/users-list/users-list.component';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [UsersFilterComponent, UsersListComponent],
  template: `
    <div class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <div class="px-4 py-6 sm:px-0">
        <h1 class="text-2xl font-semibold text-gray-900 mb-6">Users Management</h1>
        <app-users-filter></app-users-filter>
        <app-users-list></app-users-list>
      </div>
    </div>
  `,
})
export class UsersComponent {}
