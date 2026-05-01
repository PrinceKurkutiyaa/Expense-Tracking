import React, { createContext, useState, ReactNode, ComponentProps } from 'react';
import { Ionicons } from '@expo/vector-icons';

type IconName = ComponentProps<typeof Ionicons>['name'];

export type Transaction = {
  id: string;
  title: string;
  subtitle: string;
  amount: string;
  icon: IconName;
  color: string;
};

type TransactionContextType = {
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  deleteTransaction: (id: string) => void; // 1. Add this to the type
  userName: string;
  setUserName: (name: string) => void;
};

export const TransactionContext = createContext<TransactionContextType>({
  transactions: [],
  addTransaction: () => {},
  deleteTransaction: () => {},
  userName: 'Guest',
  setUserName: () => {},
});

export const TransactionProvider = ({ children }: { children: ReactNode }) => {
  const [userName, setUserName] = useState('Guest');
  //Predefined data
  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: '1', title: 'Shop', subtitle: 'Groceries', amount: '-₹1,200', icon: 'cart', color: '#E1F05E' },
    { id: '2', title: 'Uber', subtitle: 'Transport', amount: '-₹180', icon: 'car', color: '#A3E4D7' },
    { id: '3', title: 'Freelance', subtitle: 'Income', amount: '+₹14,500', icon: 'cash', color: '#1E8449' },
  ]);

  const addTransaction = (newTx: Omit<Transaction, 'id'>) => {
    const transactionWithId = { ...newTx, id: Date.now().toString() };
    setTransactions((prevTransactions) => [transactionWithId, ...prevTransactions]);
  };
  //delete function
  const deleteTransaction = (id: string) => {
    setTransactions((prevTransactions) => prevTransactions.filter(tx => tx.id !== id));
  };

  return (
    <TransactionContext.Provider value={{ transactions, addTransaction, deleteTransaction, userName, setUserName }}>
      {children}
    </TransactionContext.Provider>
  );
};