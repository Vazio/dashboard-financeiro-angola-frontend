const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://129.151.175.107/api';

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  date: string;
  createdAt: string;
  updatedAt: string;
}

export interface Stats {
  totalIncome: number;
  totalExpenses: number;
  balance: number;
}

export interface Budget {
  id: string;
  category: string;
  limit: number;
  spent: number;
  month: string;
  year: number;
  createdAt: string;
  updatedAt: string;
}

export async function getStats(): Promise<Stats> {
  const res = await fetch(`${API_URL}/stats`, {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Failed to fetch stats');
  return res.json();
}

export async function getTransactions(limit = 10): Promise<Transaction[]> {
  const res = await fetch(`${API_URL}/transactions?limit=${limit}`, {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Failed to fetch transactions');
  return res.json();
}

export async function createTransaction(data: {
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  date?: string;
}): Promise<Transaction> {
  const res = await fetch(`${API_URL}/transactions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create transaction');
  return res.json();
}

export async function deleteTransaction(id: string): Promise<void> {
  const res = await fetch(`${API_URL}/transactions/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete transaction');
}

export async function getBudgets(): Promise<Budget[]> {
  const res = await fetch(`${API_URL}/budgets`, {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Failed to fetch budgets');
  return res.json();
}

export async function checkHealth(): Promise<any> {
  const res = await fetch(`${API_URL}/health`);
  if (!res.ok) throw new Error('Health check failed');
  return res.json();
}
