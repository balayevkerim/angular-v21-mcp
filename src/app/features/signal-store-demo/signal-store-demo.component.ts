import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CounterStore } from '../../../shared/stores/counter.store';

@Component({
  selector: 'app-signal-store-demo',
  standalone: true,
  template: `
    <div class="p-8 max-w-md mx-auto bg-white rounded-xl shadow-md space-y-4">
      <h2 class="text-2xl font-bold text-gray-900">Signal Store Demo</h2>
      <div class="flex flex-col space-y-2">
        <p class="text-lg">Count: <span class="font-bold text-blue-600">{{ store.count() }}</span></p>
        <p class="text-lg">Double Count: <span class="font-bold text-green-600">{{ store.doubleCount() }}</span></p>
      </div>
      <div class="flex space-x-4">
        <button (click)="store.increment()" class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition">Increment</button>
        <button (click)="store.decrement()" class="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition">Decrement</button>
        <button (click)="store.reset()" class="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition">Reset</button>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [CounterStore],
})
export class SignalStoreDemoComponent {
  readonly store: any = inject(CounterStore);
}
