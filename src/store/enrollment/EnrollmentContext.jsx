import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';

// ---- Context API + useReducer -------------------------------------------------
// State and dispatch live in two separate contexts, so components that only
// *dispatch* never re-render when the cart contents change.

const StateContext = createContext(null);
const DispatchContext = createContext(null);

const STORAGE_KEY = 'ds-enrollment-v1';

export const initialState = { items: [], drawerOpen: false, history: [] };

export function enrollmentReducer(state, action) {
  const log = (state.history.concat(action.type)).slice(-6);
  switch (action.type) {
    case 'ADD': {
      const found = state.items.find((i) => i.id === action.item.id);
      const items = found
        ? state.items.map((i) => (i.id === found.id ? { ...i, seats: i.seats + 1 } : i))
        : [...state.items, { id: action.item.id, title: action.item.title, price: action.item.price, seats: 1 }];
      return { ...state, items, history: log };
    }
    case 'DECREMENT': {
      const items = state.items
        .map((i) => (i.id === action.id ? { ...i, seats: i.seats - 1 } : i))
        .filter((i) => i.seats > 0);
      return { ...state, items, history: log };
    }
    case 'REMOVE':
      return { ...state, items: state.items.filter((i) => i.id !== action.id), history: log };
    case 'CLEAR':
      return { ...state, items: [], history: log };
    case 'SET_DRAWER':
      return { ...state, drawerOpen: action.open };
    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
}

function init() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved ? { ...initialState, items: saved.items || [] } : initialState;
  } catch {
    return initialState;
  }
}

export function EnrollmentProvider({ children }) {
  const [state, dispatch] = useReducer(enrollmentReducer, initialState, init);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ items: state.items }));
    } catch {
      /* storage may be unavailable (private mode) – safe to ignore */
    }
  }, [state.items]);

  return (
    <DispatchContext.Provider value={dispatch}>
      <StateContext.Provider value={state}>{children}</StateContext.Provider>
    </DispatchContext.Provider>
  );
}

export function useEnrollmentState() {
  const ctx = useContext(StateContext);
  if (!ctx) throw new Error('useEnrollmentState must be used inside <EnrollmentProvider>');
  return ctx;
}

export function useEnrollmentDispatch() {
  const ctx = useContext(DispatchContext);
  if (!ctx) throw new Error('useEnrollmentDispatch must be used inside <EnrollmentProvider>');
  return ctx;
}

// Convenience hook: state + derived values + bound action creators.
export function useEnrollment() {
  const state = useEnrollmentState();
  const dispatch = useEnrollmentDispatch();

  return useMemo(() => {
    const count = state.items.reduce((n, i) => n + i.seats, 0);
    const total = state.items.reduce((sum, i) => sum + i.price * i.seats, 0);
    return {
      ...state,
      count,
      total,
      add: (item) => dispatch({ type: 'ADD', item }),
      decrement: (id) => dispatch({ type: 'DECREMENT', id }),
      remove: (id) => dispatch({ type: 'REMOVE', id }),
      clear: () => dispatch({ type: 'CLEAR' }),
      openDrawer: () => dispatch({ type: 'SET_DRAWER', open: true }),
      closeDrawer: () => dispatch({ type: 'SET_DRAWER', open: false }),
    };
  }, [state, dispatch]);
}
