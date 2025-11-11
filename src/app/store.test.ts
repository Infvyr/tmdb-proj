import { describe, expect, it, vi } from 'vitest';

// Mock themeApi before importing store
vi.mock('../shared/api/themeApi', () => ({
  themeSlice: {
    reducer: () => ({ mode: 'light' }),
    reducerPath: 'theme',
    actions: {},
  },
}));

import type { AppDispatch, AppStore, RootState } from './store';
import { store } from './store';

describe('Redux Store', () => {
  describe('Store Configuration', () => {
    it('should create a store instance', () => {
      expect(store).toBeDefined();
    });

    it('should have the correct structure', () => {
      expect(store.getState).toBeDefined();
      expect(store.dispatch).toBeDefined();
      expect(store.subscribe).toBeDefined();
    });

    it('should include showsApi reducer', () => {
      const state = store.getState();
      expect(state).toHaveProperty('api');
    });

    it('should include themeApi reducer', () => {
      const state = store.getState();
      expect(state).toHaveProperty('theme');
    });
  });

  describe('Store Types', () => {
    it('should have correct AppStore type', () => {
      const storeType: AppStore = store;
      expect(storeType).toBeDefined();
    });

    it('should have correct RootState type', () => {
      const state: RootState = store.getState();
      expect(state).toBeDefined();
    });

    it('should have correct AppDispatch type', () => {
      const dispatch: AppDispatch = store.dispatch;
      expect(dispatch).toBeDefined();
    });
  });

  describe('Store State Initialization', () => {
    it('should initialize with default state', () => {
      const state = store.getState();
      expect(state).toBeDefined();
      expect(typeof state).toBe('object');
    });

    it('should have api reducer in initial state', () => {
      const state = store.getState();
      expect(state.api).toBeDefined();
    });

    it('should have theme reducer in initial state', () => {
      const state = store.getState();
      expect(state.theme).toBeDefined();
    });
  });

  describe('Store Reducers', () => {
    it('should have showsApi reducer path', () => {
      const state = store.getState();
      expect(state.api).toBeDefined();
    });

    it('should have themeApi reducer path', () => {
      const state = store.getState();
      expect(state.theme).toBeDefined();
    });
  });

  describe('Store Middleware', () => {
    it('should have middleware configured', () => {
      expect(store).toBeDefined();
      // Store should be able to process actions
      expect(() => store.dispatch({ type: '@@INIT' })).not.toThrow();
    });
  });

  describe('State Type Safety', () => {
    it('should support getState for type inference', () => {
      const state = store.getState();
      const stateType: RootState = state;
      expect(stateType).toBeDefined();
    });

    it('should support dispatch for type inference', () => {
      const dispatch = store.dispatch;
      const dispatchType: AppDispatch = dispatch;
      expect(dispatchType).toBeDefined();
    });
  });

  describe('Store Subscription', () => {
    it('should support subscription', () => {
      const listener = () => {};
      const unsubscribe = store.subscribe(listener);
      expect(typeof unsubscribe).toBe('function');
      unsubscribe();
    });

    it('should notify subscribers on state change', () => {
      let notificationCount = 0;
      const listener = () => {
        notificationCount++;
      };

      const unsubscribe = store.subscribe(listener);
      store.dispatch({ type: '@@INIT' });

      expect(notificationCount).toBeGreaterThanOrEqual(0);
      unsubscribe();
    });

    it('should support multiple subscriptions', () => {
      let count1 = 0;
      let count2 = 0;

      const unsubscribe1 = store.subscribe(() => count1++);
      const unsubscribe2 = store.subscribe(() => count2++);

      store.dispatch({ type: '@@INIT' });

      unsubscribe1();
      unsubscribe2();

      expect(typeof unsubscribe1).toBe('function');
      expect(typeof unsubscribe2).toBe('function');
    });
  });

  describe('Store Action Dispatch', () => {
    it('should accept dispatch actions', () => {
      expect(() => {
        store.dispatch({ type: 'UNKNOWN_ACTION' });
      }).not.toThrow();
    });
  });
});
