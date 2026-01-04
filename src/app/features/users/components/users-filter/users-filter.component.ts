import { Component, inject } from '@angular/core';
import { UserStore } from '../../store/user.store';

@Component({
  selector: 'app-users-filter',
  standalone: true,
  template: `
    <div class="mb-4">
      <label for="search" class="block text-sm font-medium text-gray-700">Filter Users</label>
      <input
        type="text"
        id="search"
        [value]="store.filter()"
        (input)="onInput($event)"
        class="mt-1 p-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
        placeholder="Search by name..."
      />
    </div>
  `,
})
export class UsersFilterComponent {
  store = inject(UserStore);

  onInput(event: Event) {
    const input = event.target as HTMLInputElement;
    this.store.updateFilter(input.value);
  }
}
