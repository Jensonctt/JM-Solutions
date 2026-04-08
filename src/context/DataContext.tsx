import React, { createContext, useContext, useState, useEffect } from 'react';

// --- Types ---
export type User = {
  id: string;
  name: string;
  email: string;
  avatar: string | null;
  currency: string;
  monthlySpendingLimit: number;
  createdAt: number;
};

export type Transaction = {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  recipientName: string;
  status: 'completed' | 'pending' | 'failed';
  date: number;
  notes: string | null;
  createdAt: number;
};

export type Card = {
  id: string;
  cardNumber: string;
  cardholderName: string;
  expiryDate: string;
  cardType: 'visa' | 'mastercard' | 'amex' | 'other';
  nickname: string | null;
  createdAt: number;
};

export type Goal = {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: number;
  createdAt: number;
};

type DataContextType = {
  user: User | null;
  transactions: Transaction[];
  cards: Card[];
  goals: Goal[];
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  // Transaction actions
  addTransaction: (tx: Omit<Transaction, 'id' | 'createdAt'>) => void;
  updateTransaction: (id: string, tx: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  // Setup actions
  setUser: (user: User) => void;
};

const DataContext = createContext<DataContextType | undefined>(undefined);

// --- Mock Initial Data ---
const initialUser: User = {
  id: 'u1',
  name: 'Jane Doe',
  email: 'jane@jmsolutionss.com',
  avatar: null,
  currency: 'USD',
  monthlySpendingLimit: 3000,
  createdAt: Date.now() - 30 * 24 * 60 * 60 * 1000 // 30 days ago
};

const generateMockData = () => {
  const transactions: Transaction[] = [
    { id: 't1', type: 'income', amount: 5200, category: 'Salary', recipientName: 'JM Solutionss', status: 'completed', date: Date.now() - 5 * 24 * 60 * 60 * 1000, notes: 'Monthly Salary', createdAt: Date.now() },
    { id: 't2', type: 'expense', amount: 800, category: 'Food & Grocery', recipientName: 'Whole Foods Market', status: 'completed', date: Date.now() - 2 * 24 * 60 * 60 * 1000, notes: 'Weekly groceries', createdAt: Date.now() },
    { id: 't3', type: 'expense', amount: 1500, category: 'Bills & Utilities', recipientName: 'City Power', status: 'completed', date: Date.now() - 10 * 24 * 60 * 60 * 1000, notes: 'Electric & Water', createdAt: Date.now() },
    { id: 't4', type: 'expense', amount: 120, category: 'Entertainment', recipientName: 'Netflix', status: 'completed', date: Date.now() - 15 * 24 * 60 * 60 * 1000, notes: 'Subscription', createdAt: Date.now() },
    { id: 't5', type: 'expense', amount: 65, category: 'Transportation', recipientName: 'Uber', status: 'pending', date: Date.now() - 1 * 24 * 60 * 60 * 1000, notes: 'Ride to airport', createdAt: Date.now() },
  ];
  const cards: Card[] = [
    { id: 'c1', cardNumber: '**** **** **** 4242', cardholderName: 'Jane Doe', expiryDate: '12/25', cardType: 'visa', nickname: 'Main Travel', createdAt: Date.now() }
  ];
  const goals: Goal[] = [
    { id: 'g1', name: 'Emergency Fund', targetAmount: 10000, currentAmount: 4500, targetDate: Date.now() + 180 * 24 * 60 * 60 * 1000, createdAt: Date.now() },
    { id: 'g2', name: 'New Car', targetAmount: 25000, currentAmount: 2000, targetDate: Date.now() + 365 * 24 * 60 * 60 * 1000, createdAt: Date.now() }
  ];
  return { transactions, cards, goals };
};

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('jm_finance_user');
    return saved ? JSON.parse(saved) : initialUser;
  });
  
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('jm_finance_transactions');
    return saved ? JSON.parse(saved) : generateMockData().transactions;
  });
  
  const [cards] = useState<Card[]>(() => {
    const saved = localStorage.getItem('jm_finance_cards');
    return saved ? JSON.parse(saved) : generateMockData().cards;
  });

  const [goals] = useState<Goal[]>(() => {
    const saved = localStorage.getItem('jm_finance_goals');
    return saved ? JSON.parse(saved) : generateMockData().goals;
  });

  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('jm_finance_theme');
    if (saved) return saved === 'dark';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Effects to persist state
  useEffect(() => localStorage.setItem('jm_finance_user', JSON.stringify(user)), [user]);
  useEffect(() => localStorage.setItem('jm_finance_transactions', JSON.stringify(transactions)), [transactions]);
  useEffect(() => localStorage.setItem('jm_finance_cards', JSON.stringify(cards)), [cards]);
  useEffect(() => localStorage.setItem('jm_finance_goals', JSON.stringify(goals)), [goals]);
  useEffect(() => {
    localStorage.setItem('jm_finance_theme', isDarkMode ? 'dark' : 'light');
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Actions
  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  const addTransaction = (tx: Omit<Transaction, 'id' | 'createdAt'>) => {
    const newTx: Transaction = {
      ...tx,
      id: Math.random().toString(36).substring(2, 9),
      createdAt: Date.now()
    };
    setTransactions(prev => [newTx, ...prev]);
  };

  const updateTransaction = (id: string, updated: Partial<Transaction>) => {
    setTransactions(prev => prev.map(t => t.id === id ? { ...t, ...updated } : t));
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  return (
    <DataContext.Provider value={{
      user, transactions, cards, goals, isDarkMode, toggleDarkMode,
      addTransaction, updateTransaction, deleteTransaction, setUser
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
