'use client';

import { useState, useCallback, useEffect } from 'react';
import {
  fetchDashboardData,
  fetchDashboardSummary,
  fetchSalesChart,
  fetchTransactions,
  DashboardData,
  KPISummary,
  SalesChartData,
  Transaction,
} from '@/services/dashboard.service';

interface DashboardState {
  summary: KPISummary | null;
  salesChart: SalesChartData[] | null;
  transactions: Transaction[] | null;
  isLoading: boolean;
  error: string | null;
}

/**
 * useDashboard Hook
 * Manages dashboard data fetching and state
 * Provides ability to refetch individual sections or all data
 */
export function useDashboard() {
  const [state, setState] = useState<DashboardState>({
    summary: null,
    salesChart: null,
    transactions: null,
    isLoading: false,
    error: null,
  });

  /**
   * Fetch all dashboard data
   */
  const fetchAll = useCallback(async () => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));
    try {
      const data = await fetchDashboardData();
      setState({
        summary: data.summary,
        salesChart: data.salesChart,
        transactions: data.transactions,
        isLoading: false,
        error: null,
      });
    } catch (error: any) {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: error.message || 'Failed to load dashboard data',
      }));
    }
  }, []);

  /**
   * Fetch only summary data
   */
  const fetchSummary = useCallback(async () => {
    try {
      const data = await fetchDashboardSummary();
      setState((prev) => ({
        ...prev,
        summary: data,
      }));
    } catch (error: any) {
      setState((prev) => ({
        ...prev,
        error: error.message || 'Failed to load summary',
      }));
    }
  }, []);

  /**
   * Fetch only sales chart data
   */
  const fetchChart = useCallback(async () => {
    try {
      const data = await fetchSalesChart();
      setState((prev) => ({
        ...prev,
        salesChart: data,
      }));
    } catch (error: any) {
      setState((prev) => ({
        ...prev,
        error: error.message || 'Failed to load chart data',
      }));
    }
  }, []);

  /**
   * Fetch only transactions
   */
  const fetchTxns = useCallback(async () => {
    try {
      const data = await fetchTransactions();
      setState((prev) => ({
        ...prev,
        transactions: data,
      }));
    } catch (error: any) {
      setState((prev) => ({
        ...prev,
        error: error.message || 'Failed to load transactions',
      }));
    }
  }, []);

  /**
   * Retry failed operation
   */
  const retry = useCallback(() => {
    fetchAll();
  }, [fetchAll]);

  /**
   * Clear error state
   */
  const clearError = useCallback(() => {
    setState((prev) => ({ ...prev, error: null }));
  }, []);

  // Initial fetch on mount
  useEffect(() => {
    fetchAll();
  }, []);

  return {
    ...state,
    fetchAll,
    fetchSummary,
    fetchChart,
    fetchTxns,
    retry,
    clearError,
  };
}
