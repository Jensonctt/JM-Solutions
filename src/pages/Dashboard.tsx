import { useMemo } from 'react';
import { useData, Transaction } from '../context/DataContext';
import { ArrowUpRight, DollarSign, Wallet2, TrendingUp, PiggyBank } from 'lucide-react';
import './Dashboard.css';

// Widget imports (will be created next)
import IncomeChart from './widgets/IncomeChart';
import BudgetChart from './widgets/BudgetChart';
import RecentTransactions from './widgets/RecentTransactions';
import SpendingLimit from './widgets/SpendingLimit';
import MyCardsWidget from './widgets/MyCardsWidget';

export default function Dashboard() {
  const { user, transactions } = useData();

  // Calculate metrics
  const metrics = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    let totalIncome = 0;
    let totalExpense = 0;
    
    // Simplification for Mockup MVP: Calculate total over all time for total balance
    // For Income/Expense, calculate current month
    transactions.forEach((t: Transaction) => {
      const txDate = new Date(t.date);
      const isCurrentMonth = txDate.getMonth() === currentMonth && txDate.getFullYear() === currentYear;
      
      if (t.type === 'income') {
        if (isCurrentMonth) totalIncome += t.amount;
      } else {
        if (isCurrentMonth) totalExpense += t.amount;
      }
    });

    const totalBalance = transactions.reduce((acc: number, t: Transaction) => t.type === 'income' ? acc + t.amount : acc - t.amount, 0);
    const totalSavings = totalIncome - totalExpense;

    return {
      balance: totalBalance,
      income: totalIncome,
      expense: totalExpense,
      savings: totalSavings
    };
  }, [transactions]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: user?.currency || 'USD' }).format(amount);
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Dashboard Output</h1>
        <p className="subtitle">Welcome back, {user?.name}. Here's your financial overview.</p>
      </div>

      {/* Key Metrics Setup */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-title">Total Balance</span>
            <div className="metric-icon bg-navy"><Wallet2 size={20} color="white"/></div>
          </div>
          <div className="metric-amount">{formatCurrency(metrics.balance)}</div>
          <div className="metric-change positive">
            <ArrowUpRight size={16} /> <span>+2.5%</span> from last month
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-title">Income</span>
            <div className="metric-icon bg-success"><TrendingUp size={20} color="white"/></div>
          </div>
          <div className="metric-amount">{formatCurrency(metrics.income)}</div>
          <div className="metric-change positive">
            <ArrowUpRight size={16} /> <span>+4.1%</span> from last month
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-title">Expense</span>
            <div className="metric-icon bg-danger"><DollarSign size={20} color="white"/></div>
          </div>
          <div className="metric-amount">{formatCurrency(metrics.expense)}</div>
          <div className="metric-change negative">
            <ArrowUpRight size={16} /> <span>+1.2%</span> from last month
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-title">Total Savings</span>
            <div className="metric-icon bg-primary"><PiggyBank size={20} color="white"/></div>
          </div>
          <div className="metric-amount">{formatCurrency(metrics.savings)}</div>
          <div className="metric-change positive">
            <ArrowUpRight size={16} /> <span>+8.4%</span> from last month
          </div>
        </div>
      </div>

      {/* Charts & Widgets Grid */}
      <div className="dashboard-widgets-grid">
        <div className="col-span-2">
          <IncomeChart />
        </div>
        <div className="col-span-1">
          <BudgetChart />
        </div>
        
        <div className="col-span-2">
          <RecentTransactions />
        </div>
        <div className="col-span-1 widgets-sidebar">
          <SpendingLimit />
          <MyCardsWidget />
        </div>
      </div>
    </div>
  );
}
