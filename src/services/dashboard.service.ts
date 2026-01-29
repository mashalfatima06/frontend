import api from './api';
import {
  mockDashboardSummary,
  mockSalesChart,
  mockTransactions,
} from './mock-data';

/**
 * Dashboard Service
 * Handles all dashboard-related API calls
 */

export interface KPISummary {
  totalRevenue: number;
  totalOrders: number;
  activeCustomers: number;
  conversionRate: number;
  growth: {
    revenue: number;
    orders: number;
    customers: number;
  };
}

export interface SalesChartData {
  month: string;
  sales: number;
  revenue: number;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  type: 'income' | 'expense';
}

export interface DashboardData {
  summary: KPISummary;
  salesChart: SalesChartData[];
  transactions: Transaction[];
}

/**
 * Fetch dashboard summary (KPI cards)
 * Falls back to mock data if API is unavailable
 */
export async function fetchDashboardSummary(): Promise<KPISummary> {
  try {
    const response = await api.get<KPISummary>('/dashboard/summary');
    return response.data;
  } catch (error: any) {
    // Return mock data in demo mode
    console.log('Using mock dashboard summary');
    return mockDashboardSummary;
  }
}

/**
 * Fetch sales chart data
 * Falls back to mock data if API is unavailable
 */
export async function fetchSalesChart(): Promise<SalesChartData[]> {
  try {
    const response = await api.get<SalesChartData[]>('/dashboard/sales-chart');
    return response.data;
  } catch (error: any) {
    // Return mock data in demo mode
    console.log('Using mock sales chart');
    return mockSalesChart;
  }
}

/**
 * Fetch recent transactions
 * Falls back to mock data if API is unavailable
 */
export async function fetchTransactions(
  limit: number = 10
): Promise<Transaction[]> {
  try {
    const response = await api.get<Transaction[]>('/dashboard/transactions', {
      params: { limit },
    });
    return response.data;
  } catch (error: any) {
    // Return mock data in demo mode
    console.log('Using mock transactions');
    return mockTransactions.slice(0, limit);
  }
}

/**
 * Fetch all dashboard data in one call
 */
export async function fetchDashboardData(): Promise<DashboardData> {
  try {
    const [summary, salesChart, transactions] = await Promise.all([
      fetchDashboardSummary(),
      fetchSalesChart(),
      fetchTransactions(),
    ]);

    return {
      summary,
      salesChart,
      transactions,
    };
  } catch (error: any) {
    throw {
      message: error.message || 'Failed to fetch dashboard data',
      ...error,
    };
  }
}
