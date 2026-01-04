import { Component, inject, OnInit } from '@angular/core';
import { UserStore } from '../../store/user.store';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white shadow overflow-hidden sm:rounded-md">
      @if (store.loading()) {
        <div class="p-4 text-center text-gray-500">Loading users...</div>
      } @else if (store.error()) {
        <div class="p-4 text-center text-red-500">{{ store.error() }}</div>
      } @else {
        <ul role="list" class="divide-y divide-gray-200">
          @for (user of store.filteredUsers(); track user.id) {
            <li>
              <div class="px-4 py-4 sm:px-6">
                <div class="flex items-center justify-between">
                  <p class="text-sm font-medium text-indigo-600 truncate">{{ user.name }}</p>
                  <div class="ml-2 flex-shrink-0 flex">
                    <p
                      class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800"
                    >
                      {{ user.role }}
                    </p>
                  </div>
                </div>
                <div class="mt-2 sm:flex sm:justify-between">
                  <div class="sm:flex">
                    <p class="flex items-center text-sm text-gray-500">
                      {{ user.email }}
                    </p>
                  </div>
                </div>
              </div>
            </li>
          } @empty {
             <div class="p-4 text-center text-gray-500">No users found.</div>
          }
        </ul>
      }
    </div>
    <div class="mt-2 text-sm text-gray-500">
      Showing {{ store.filteredCount() }} of {{ store.totalCount() }} users
    </div>
  `,
})
export class UsersListComponent implements OnInit {
  store = inject(UserStore);

  ngOnInit() {
    this.store.loadUsers();
  }
}
