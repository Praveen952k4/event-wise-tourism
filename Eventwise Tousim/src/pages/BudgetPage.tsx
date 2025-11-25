import { useState } from 'react';
import { useStore } from '../store/useStore';
import { BudgetItem } from '../types';
import { Plus, DollarSign, TrendingUp, PieChart, Trash2 } from 'lucide-react';
import { format } from 'date-fns';

export default function BudgetPage() {
  const { user, addBudgetItem, removeBudgetItem } = useStore();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newItem, setNewItem] = useState({
    category: 'Accommodation',
    amount: '',
    description: '',
  });

  const categories = [
    'Accommodation',
    'Food',
    'Transportation',
    'Activities',
    'Shopping',
    'Other',
  ];

  const handleAddItem = () => {
    if (!newItem.amount || !newItem.description) {
      alert('Please fill in all fields');
      return;
    }

    const item: BudgetItem = {
      id: Date.now().toString(),
      category: newItem.category,
      amount: parseFloat(newItem.amount),
      description: newItem.description,
      date: new Date().toISOString(),
    };

    addBudgetItem(item);
    setNewItem({ category: 'Accommodation', amount: '', description: '' });
    setShowAddForm(false);
  };

  const handleDeleteItem = (itemId: string) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      removeBudgetItem(itemId);
    }
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  const budgetPercentage = (user.budget.spent / user.budget.total) * 100;
  const remaining = user.budget.total - user.budget.spent;

  // Calculate spending by category
  const spendingByCategory = user.budget.items.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + item.amount;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">Budget Planner</h2>
        <p className="text-gray-600 text-sm md:text-base">Track and manage your travel expenses</p>
      </div>

      {/* Budget Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="card bg-gradient-to-br from-blue-50 to-blue-100">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs md:text-sm text-gray-600">Total Budget</p>
            <DollarSign className="text-blue-600" size={20} />
          </div>
          <p className="text-2xl md:text-3xl font-bold text-gray-800">
            ₹{user.budget.total.toFixed(2)}
          </p>
        </div>

        <div className="card bg-gradient-to-br from-red-50 to-red-100">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs md:text-sm text-gray-600">Spent</p>
            <TrendingUp className="text-red-600" size={20} />
          </div>
          <p className="text-2xl md:text-3xl font-bold text-gray-800">
            ₹{user.budget.spent.toFixed(2)}
          </p>
        </div>

        <div className="card bg-gradient-to-br from-green-50 to-green-100 sm:col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs md:text-sm text-gray-600">Remaining</p>
            <PieChart className="text-green-600" size={20} />
          </div>
          <p className="text-2xl md:text-3xl font-bold text-gray-800">
            ₹{remaining.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Budget Progress Bar */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Budget Usage</h3>
        <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
          <div
            className={`h-4 rounded-full transition-all ${
              budgetPercentage > 90
                ? 'bg-red-600'
                : budgetPercentage > 70
                ? 'bg-yellow-600'
                : 'bg-green-600'
            }`}
            style={{ width: `${Math.min(budgetPercentage, 100)}%` }}
          />
        </div>
        <p className="text-sm text-gray-600">
          {budgetPercentage.toFixed(1)}% of budget used
        </p>
      </div>

      {/* Spending by Category */}
      {Object.keys(spendingByCategory).length > 0 && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Spending by Category
          </h3>
          <div className="space-y-3">
            {Object.entries(spendingByCategory).map(([category, amount]) => (
              <div key={category}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">{category}</span>
                  <span className="text-sm font-semibold text-gray-800">
                    ₹{amount.toFixed(2)}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary-600 h-2 rounded-full"
                    style={{ width: `${(amount / user.budget.spent) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add Expense Button */}
      <button
        onClick={() => setShowAddForm(!showAddForm)}
        className="btn-primary w-full flex items-center justify-center"
      >
        <Plus size={20} className="mr-2" />
        Add Expense
      </button>

      {/* Add Expense Form */}
      {showAddForm && (
        <div className="card bg-gray-50">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">New Expense</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                value={newItem.category}
                onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                className="input-field"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Amount (₹)
              </label>
              <input
                type="number"
                step="0.01"
                value={newItem.amount}
                onChange={(e) => setNewItem({ ...newItem, amount: e.target.value })}
                className="input-field"
                placeholder="0.00"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <input
                type="text"
                value={newItem.description}
                onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                className="input-field"
                placeholder="What did you spend on?"
              />
            </div>

            <div className="flex gap-2">
              <button onClick={handleAddItem} className="btn-primary flex-1">
                Add Expense
              </button>
              <button
                onClick={() => setShowAddForm(false)}
                className="btn-secondary flex-1"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Recent Expenses */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Expenses</h3>
        {user.budget.items.length > 0 ? (
          <div className="space-y-3">
            {user.budget.items
              .slice()
              .reverse()
              .map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex-1">
                    <p className="font-medium text-gray-800 text-sm md:text-base">{item.description}</p>
                    <p className="text-xs md:text-sm text-gray-600">
                      {item.category} • {format(new Date(item.date), 'MMM dd, yyyy')}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <p className="font-bold text-gray-800 text-sm md:text-base">₹{item.amount.toFixed(2)}</p>
                    <button
                      onClick={() => handleDeleteItem(item.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete expense"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
          </div>
        ) : (
          <p className="text-gray-600 text-center py-8">
            No expenses recorded yet. Add your first expense above!
          </p>
        )}
      </div>
    </div>
  );
}
