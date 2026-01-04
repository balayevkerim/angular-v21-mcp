import { Injectable, computed, inject, signal } from '@angular/core';
import { User } from '../models/user.model';
import { MockDataService } from '../../../core/services/mock-data.service';

interface UserState {
  users: User[];
  loading: boolean;
  error: string | null;
  filter: string;
}

@Injectable({
  providedIn: 'root',
})
export class UserStore {
  private mockService = inject(MockDataService);

  // State signals
  private state = signal<UserState>({
    users: [],
    loading: false,
    error: null,
    filter: '',
  });

  // Selectors (Computed signals)
  readonly users = computed(() => this.state().users);
  readonly loading = computed(() => this.state().loading);
  readonly error = computed(() => this.state().error);
  readonly filter = computed(() => this.state().filter);

  readonly filteredUsers = computed(() => {
    const filterText = this.filter().toLowerCase();
    const users = this.users();
    return users.filter((user) => user.name.toLowerCase().includes(filterText));
  });

  readonly totalCount = computed(() => this.users().length);
  readonly filteredCount = computed(() => this.filteredUsers().length);

  // Actions
  loadUsers() {
    this.patchState({ loading: true, error: null });
    this.mockService.getUsers().subscribe({
      next: (users) => {
        this.patchState({ users, loading: false });
      },
      error: (err) => {
        this.patchState({ error: 'Failed to load users', loading: false });
      },
    });
  }

  updateFilter(filter: string) {
    this.patchState({ filter });
  }

  addUser(user: User) {
    this.patchState({ users: [...this.state().users, user] });
  }

  // Helper to update state
  private patchState(partialState: Partial<UserState>) {
    this.state.update((currentState) => ({ ...currentState, ...partialState }));
  }
}
