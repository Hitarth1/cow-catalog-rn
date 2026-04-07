import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
} from 'react';
import {Cow, CowEvent, FilterState} from '../types';
import {StorageService} from '../storage/storage';

// ─── State 
interface CowState {
  cows: Cow[];
  loading: boolean;
  searchQuery: string;
  filters: FilterState;
}

const initialState: CowState = {
  cows: [],
  loading: true,
  searchQuery: '',
  filters: {status: 'All', pen: 'All'},
};

// ─── Actions 
type Action =
  | {type: 'SET_COWS'; payload: Cow[]}
  | {type: 'ADD_COW'; payload: Cow}
  | {type: 'SET_LOADING'; payload: boolean}
  | {type: 'SET_SEARCH'; payload: string}
  | {type: 'SET_FILTERS'; payload: FilterState};

function reducer(state: CowState, action: Action): CowState {
  switch (action.type) {
    case 'SET_COWS':
      return {...state, cows: action.payload, loading: false};
    case 'ADD_COW':
      return {...state, cows: [action.payload, ...state.cows]};
    case 'SET_LOADING':
      return {...state, loading: action.payload};
    case 'SET_SEARCH':
      return {...state, searchQuery: action.payload};
    case 'SET_FILTERS':
      return {...state, filters: action.payload};
    default:
      return state;
  }
}

// ─── Context 
interface CowContextValue {
  state: CowState;
  addCow: (cow: Omit<Cow, 'id' | 'createdAt' | 'lastEventDate' | 'events'>) => Promise<{success: boolean; error?: string}>;
  getCowById: (id: string) => Cow | undefined;
  isEarTagUnique: (tag: string) => boolean;
  setSearch: (query: string) => void;
  setFilters: (filters: FilterState) => void;
  filteredCows: Cow[];
  allPens: string[];
}

const CowContext = createContext<CowContextValue | null>(null);

// ─── Provider 
export const CowProvider: React.FC<{children: React.ReactNode}> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    StorageService.loadCows().then(cows => {
      dispatch({type: 'SET_COWS', payload: cows});
    });
  }, []);

  // Persist whenever cows change (after initial load)
  useEffect(() => {
    if (!state.loading) {
      StorageService.saveCows(state.cows);
    }
  }, [state.cows, state.loading]);

  const isEarTagUnique = useCallback(
    (tag: string) =>
      !state.cows.some(
        c => c.earTag.toLowerCase() === tag.toLowerCase(),
      ),
    [state.cows],
  );

  const addCow = useCallback(
    async (
      data: Omit<Cow, 'id' | 'createdAt' | 'lastEventDate' | 'events'>,
    ) => {
      if (!isEarTagUnique(data.earTag)) {
        return {success: false, error: 'Ear tag already exists'};
      }
      const now = new Date().toISOString();
      const firstEvent: CowEvent = {
        id: `event-${Date.now()}`,
        type: 'created',
        date: now,
        description: 'Cow registered in system',
        weight: data.weight,
      };
      const newCow: Cow = {
        ...data,
        id: `cow-${Date.now()}`,
        createdAt: now,
        lastEventDate: now,
        events: [firstEvent],
      };
      dispatch({type: 'ADD_COW', payload: newCow});
      return {success: true};
    },
    [isEarTagUnique],
  );

  const getCowById = useCallback(
    (id: string) => state.cows.find(c => c.id === id),
    [state.cows],
  );

  const setSearch = useCallback(
    (query: string) => dispatch({type: 'SET_SEARCH', payload: query}),
    [],
  );

  const setFilters = useCallback(
    (filters: FilterState) => dispatch({type: 'SET_FILTERS', payload: filters}),
    [],
  );

  const filteredCows = state.cows.filter(cow => {
    const matchesSearch =
      state.searchQuery === '' ||
      cow.earTag.toLowerCase().includes(state.searchQuery.toLowerCase());
    const matchesStatus =
      state.filters.status === 'All' || cow.status === state.filters.status;
    const matchesPen =
      state.filters.pen === 'All' || cow.pen === state.filters.pen;
    return matchesSearch && matchesStatus && matchesPen;
  });

  const allPens = Array.from(new Set(state.cows.map(c => c.pen))).sort();

  return (
    <CowContext.Provider
      value={{
        state,
        addCow,
        getCowById,
        isEarTagUnique,
        setSearch,
        setFilters,
        filteredCows,
        allPens,
      }}>
      {children}
    </CowContext.Provider>
  );
};

export const useCows = (): CowContextValue => {
  const ctx = useContext(CowContext);
  if (!ctx) {
    throw new Error('useCows must be used inside CowProvider');
  }
  return ctx;
};
