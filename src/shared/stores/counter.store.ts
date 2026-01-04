import { computed, Signal } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';

type CounterState = {
  count: number;
};

const initialState: CounterState = {
  count: 0,
};

export const CounterStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed(({ count }: { count: Signal<number> }) => ({
    doubleCount: computed(() => count() * 2),
  })),
  withMethods((store) => ({ 
    increment() {
      patchState(store, (state: CounterState) => ({ count: state.count + 1 }));
    },
    decrement() {
      patchState(store, (state: CounterState) => ({ count: state.count - 1 }));
    },
    reset() {
      patchState(store, initialState);
    },
  })),
);
