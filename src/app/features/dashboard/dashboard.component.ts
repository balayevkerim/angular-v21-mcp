import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/auth/auth.service';
import { HeavyChartComponent } from './components/heavy-chart/heavy-chart.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, HeavyChartComponent],
  template: `
    <div class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <div class="px-4 py-6 sm:px-0">
        <h1 class="text-3xl font-bold text-gray-900 mb-6">
          Welcome back, {{ authService.currentUser()?.name }}!
        </h1>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Card 1 -->
          <div class="bg-white overflow-hidden shadow rounded-lg">
            <div class="px-4 py-5 sm:p-6">
              <dt class="text-sm font-medium text-gray-500 truncate">Total Users</dt>
              <dd class="mt-1 text-3xl font-semibold text-gray-900">71,897</dd>
            </div>
          </div>

          <!-- Card 2 -->
          <div class="bg-white overflow-hidden shadow rounded-lg">
            <div class="px-4 py-5 sm:p-6">
              <dt class="text-sm font-medium text-gray-500 truncate">Avg. Open Rate</dt>
              <dd class="mt-1 text-3xl font-semibold text-gray-900">58.16%</dd>
            </div>
          </div>
        </div>

        <div class="mt-8">
          <h2 class="text-xl font-semibold text-gray-900 mb-4">Performance Analytics</h2>
          
          <!-- Deferred View Demo -->
          @defer (on viewport) {
            <app-heavy-chart />
          } @placeholder {
            <div class="h-64 bg-gray-100 rounded-lg animate-pulse flex items-center justify-center text-gray-400">
              Loading chart... (Scroll to view)
            </div>
          } @loading (minimum 1s) {
            <div class="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
              <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
            </div>
          } @error {
            <div class="h-64 bg-red-50 rounded-lg flex items-center justify-center text-red-500">
              Failed to load chart
            </div>
          }
        </div>
      </div>
    </div>
  `
})
export class DashboardComponent {
  authService = inject(AuthService);
}
