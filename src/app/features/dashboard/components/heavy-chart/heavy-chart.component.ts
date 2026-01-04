import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-heavy-chart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-6 bg-white rounded-lg shadow-lg border border-gray-200">
      <h3 class="text-lg font-semibold text-gray-800 mb-4">Heavy Chart Component</h3>
      <div class="h-64 bg-gradient-to-r from-blue-500 to-purple-600 rounded flex items-center justify-center text-white">
        [Complex Data Visualization Loaded]
      </div>
      <p class="mt-4 text-gray-600">
        This component was lazy loaded using Angular's defer block!
      </p>
    </div>
  `
})
export class HeavyChartComponent {
  constructor() {
    console.log('HeavyChartComponent loaded!');
  }
}
