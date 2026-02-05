'use client';

import { useEffect, useState } from 'react';
import { getStats, getTransactions, createTransaction, deleteTransaction, type Transaction, type Stats } from '@/lib/api';

export default function Home() {
  const [stats, setStats] = useState<Stats>({ totalIncome: 0, totalExpenses: 0, balance: 0 });
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    type: 'expense' as 'income' | 'expense',
    category: '',
  });

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [statsData, transactionsData] = await Promise.all([
        getStats(),
        getTransactions(10)
      ]);
      setStats(statsData);
      setTransactions(transactionsData);
    } catch (err) {
      setError('Erro ao carregar dados. Verifique a conexão com a API.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createTransaction({
        description: formData.description,
        amount: parseFloat(formData.amount),
        type: formData.type,
        category: formData.category,
      });
      setFormData({ description: '', amount: '', type: 'expense', category: '' });
      setShowForm(false);
      await loadData();
    } catch (err) {
      alert('Erro ao criar transação');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Deseja realmente eliminar esta transação?')) return;
    try {
      await deleteTransaction(id);
      await loadData();
    } catch (err) {
      alert('Erro ao eliminar transação');
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen p-8 bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-2xl text-gray-600">A carregar...</div>
      </main>
    );
  }

  return (
    <main className="min-h-screen p-8 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">
            Dashboard Financeiro Angola 🇦🇴
          </h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition"
          >
            {showForm ? 'Cancelar' : '+ Nova Transação'}
          </button>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-8">
            {error}
          </div>
        )}

        {showForm && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Nova Transação</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Descrição
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Valor (AOA)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tipo
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as 'income' | 'expense' })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="expense">Despesa</option>
                    <option value="income">Receita</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Categoria
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Ex: Alimentação, Transporte, Salário..."
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition"
              >
                Criar Transação
              </button>
            </form>
          </div>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-sm font-semibold text-gray-600 mb-2">Receitas</h3>
            <p className="text-3xl font-bold text-green-600">
              {stats.totalIncome.toLocaleString('pt-AO', { minimumFractionDigits: 2 })} AOA
            </p>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-sm font-semibold text-gray-600 mb-2">Despesas</h3>
            <p className="text-3xl font-bold text-red-600">
              {stats.totalExpenses.toLocaleString('pt-AO', { minimumFractionDigits: 2 })} AOA
            </p>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-sm font-semibold text-gray-600 mb-2">Saldo</h3>
            <p className="text-3xl font-bold text-blue-600">
              {stats.balance.toLocaleString('pt-AO', { minimumFractionDigits: 2 })} AOA
            </p>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Transações Recentes
          </h2>
          
          {transactions.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              Nenhuma transação registada ainda. Clique em &quot;Nova Transação&quot; para começar.
            </p>
          ) : (
            <div className="space-y-3">
              {transactions.map((t) => (
                <div key={t.id} className="flex justify-between items-center p-4 border-b hover:bg-gray-50">
                  <div className="flex-1">
                    <p className="font-semibold">{t.description}</p>
                    <p className="text-sm text-gray-500">{t.category} • {new Date(t.date).toLocaleDateString('pt-PT')}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className={`font-bold text-lg ${
                      t.type === 'income' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {t.type === 'income' ? '+' : '-'}
                      {t.amount.toLocaleString('pt-AO', { minimumFractionDigits: 2 })} AOA
                    </p>
                    <button
                      onClick={() => handleDelete(t.id)}
                      className="text-red-600 hover:text-red-800 font-semibold"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        
        <div className="mt-8 text-center text-gray-600">
          <p>Frontend: Vercel | Backend: Oracle Cloud ({process.env.NEXT_PUBLIC_API_URL})</p>
          <p className="text-sm mt-2">Arquitectura separada ✅</p>
        </div>
      </div>
    </main>
  );
}
