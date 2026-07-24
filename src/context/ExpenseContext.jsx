import React, { createContext, useContext, useReducer, useMemo } from 'react';
import { initialExpenses, initialBudgets, initialGoals, CATEGORIES } from '../data/mockData.js';

const ExpenseContext = createContext(null);

const initialState = {
  expenses: initialExpenses,
  budgets: initialBudgets,
  goals: initialGoals,
  customCategories: []
};

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_EXPENSE':
      return { ...state, expenses: [action.payload, ...state.expenses] };
    case 'UPDATE_EXPENSE':
      return {
        ...state,
        expenses: state.expenses.map((e) =>
          e.id === action.payload.id ? action.payload : e
        )
      };
    case 'DELETE_EXPENSE':
      return {
        ...state,
        expenses: state.expenses.filter((e) => e.id !== action.payload)
      };
    case 'SET_BUDGET':
      return {
        ...state,
        budgets: state.budgets.some((b) => b.category === action.payload.category)
          ? state.budgets.map((b) =>
              b.category === action.payload.category ? action.payload : b
            )
          : [...state.budgets, action.payload]
      };
    case 'ADD_GOAL':
      return { ...state, goals: [action.payload, ...state.goals] };
    case 'UPDATE_GOAL':
      return {
        ...state,
        goals: state.goals.map((g) => (g.id === action.payload.id ? action.payload : g))
      };
    case 'DELETE_GOAL':
      return { ...state, goals: state.goals.filter((g) => g.id !== action.payload) };
    case 'ADD_CATEGORY': {
      const name = action.payload.trim();
      if (!name || state.customCategories.includes(name) || CATEGORIES.includes(name)) {
        return state;
      }
      return { ...state, customCategories: [...state.customCategories, name] };
    }
    default:
      return state;
  }
}

export function ExpenseProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const actions = useMemo(
    () => ({
      addExpense: (expense) =>
        dispatch({
          type: 'ADD_EXPENSE',
          payload: { ...expense, id: crypto.randomUUID() }
        }),
      updateExpense: (expense) => dispatch({ type: 'UPDATE_EXPENSE', payload: expense }),
      deleteExpense: (id) => dispatch({ type: 'DELETE_EXPENSE', payload: id }),
      setBudget: (budget) => dispatch({ type: 'SET_BUDGET', payload: budget }),
      addGoal: (goal) =>
        dispatch({ type: 'ADD_GOAL', payload: { ...goal, id: crypto.randomUUID() } }),
      updateGoal: (goal) => dispatch({ type: 'UPDATE_GOAL', payload: goal }),
      deleteGoal: (id) => dispatch({ type: 'DELETE_GOAL', payload: id }),
      addCategory: (name) => dispatch({ type: 'ADD_CATEGORY', payload: name })
    }),
    []
  );

  const allCategories = useMemo(
    () => [...CATEGORIES, ...state.customCategories],
    [state.customCategories]
  );

  const value = useMemo(
    () => ({ ...state, ...actions, allCategories }),
    [state, actions, allCategories]
  );

  return <ExpenseContext.Provider value={value}>{children}</ExpenseContext.Provider>;
}

export function useExpenses() {
  const ctx = useContext(ExpenseContext);
  if (!ctx) throw new Error('useExpenses must be used within ExpenseProvider');
  return ctx;
}