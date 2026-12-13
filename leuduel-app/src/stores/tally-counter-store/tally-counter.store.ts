import { inject, Injector, runInInjectionContext } from '@angular/core';
import {
  patchState,
  signalStore,
  watchState,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';
import { PersistanceService } from '../../services/settings/persistance.service';

interface TallyCounterState {
  value: number;
}

const initialState: TallyCounterState = {
  value: 0,
};

const TALLY_COUNTER_STORE_KEY = 'tally_counter_store';

export const TallyCounterStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods((store) => ({
    increment() {
      patchState(store, { value: store.value() + 1 });
    },
    decrement() {
      if (store.value() === 0) {
        return;
      }
      patchState(store, { value: Math.max(0, store.value() - 1) });
    },
    reset() {
      if (store.value() === 0) {
        return;
      }
      patchState(store, { value: 0 });
    },
  })),
  withHooks({
    onInit(store, persistance = inject(PersistanceService), injector = inject(Injector)) {
      persistance.load<TallyCounterState>(TALLY_COUNTER_STORE_KEY).then((saved) => {
        if (saved) patchState(store, saved);
        runInInjectionContext(injector, () =>
          watchState(store, (state) => persistance.save(TALLY_COUNTER_STORE_KEY, state)),
        );
      });
    },
  }),
);
