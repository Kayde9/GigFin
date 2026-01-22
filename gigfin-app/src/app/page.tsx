'use client';

import { TrendingUp, TrendingDown, Wallet, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Header from '@/components/layout/Header';
import Card, { CardHeader } from '@/components/layout/Card';
import { useFinance } from '@/context/FinanceContext';
import { formatCurrency, calculateTotals, filterByTimeRange } from '@/lib/utils';
import IncomeExpenseChart from '@/components/charts/IncomeExpenseChart';
import BusinessPersonalSplit from '@/components/charts/BusinessPersonalSplit';
import RecentTransactions from '@/components/transactions/RecentTransactions';
import QuickAddTransaction from '@/components/transactions/QuickAddTransaction';

export default function Dashboard() {
  const { state } = useFinance();
  const monthlyTransactions = filterByTimeRange(state.transactions, 'month');
  const totals = calculateTotals(monthlyTransactions);

  const stats = [
    {
      label: 'Total Income',
      value: totals.totalIncome,
      change: '+12.5%',
      trend: 'up',
      icon: TrendingUp,
      gradient: 'stats-income',
    },
    {
      label: 'Total Expenses',
      value: totals.totalExpenses,
      change: '-3.2%',
      trend: 'down',
      icon: TrendingDown,
      gradient: 'stats-expense',
    },
    {
      label: 'Net Profit',
      value: totals.netProfit,
      change: '+18.4%',
      trend: 'up',
      icon: Wallet,
      gradient: 'stats-profit',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header
        title="Dashboard"
        subtitle="Welcome back! Here's your financial overview."
      />

      <div className="p-6">
        {/* Stats Cards */}
        <div className="mb-6 grid gap-6 md:grid-cols-3">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className={`rounded-xl p-6 text-white shadow-lg ${stat.gradient}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium opacity-90">{stat.label}</p>
                    <p className="mt-2 text-3xl font-bold">
                      {formatCurrency(stat.value)}
                    </p>
                    <div className="mt-2 flex items-center gap-1 text-sm">
                      {stat.trend === 'up' ? (
                        <ArrowUpRight className="h-4 w-4" />
                      ) : (
                        <ArrowDownRight className="h-4 w-4" />
                      )}
                      <span>{stat.change} from last month</span>
                    </div>
                  </div>
                  <div className="rounded-full bg-white/20 p-3">
                    <stat.icon className="h-6 w-6" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quick Add Transaction */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-6"
        >
          <QuickAddTransaction />
        </motion.div>

        {/* Charts Row */}
        <div className="mb-6 grid gap-6 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2"
          >
            <Card>
              <CardHeader
                title="Income vs Expenses"
                subtitle="Last 6 months trend"
              />
              <IncomeExpenseChart />
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card>
              <CardHeader
                title="Business vs Personal"
                subtitle="Transaction split"
              />
              <BusinessPersonalSplit />
            </Card>
          </motion.div>
        </div>

        {/* Recent Transactions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card>
            <CardHeader
              title="Recent Transactions"
              subtitle="Your latest financial activity"
            />
            <RecentTransactions />
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
