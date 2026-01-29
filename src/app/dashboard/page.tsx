'use client';

import React, { useEffect } from 'react';
import { Row, Col, Spin, Button, Space } from 'antd';
import {
  DollarOutlined,
  ShoppingCartOutlined,
  UserOutlined,
  PercentageOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth.context';
import { useDashboard } from '@/hooks/useDashboard';
import { MainLayout } from '@/components/layout/MainLayout';
import { KPICard, KPICardSkeleton } from '@/components/ui/KPICard';
import { SalesChart, SalesChartSkeleton } from '@/components/ui/SalesChart';
import {
  TransactionsTable,
  TransactionsTableSkeleton,
} from '@/components/ui/TransactionsTable';
import { ErrorFallback } from '@/components/ui/ErrorFallback';
import styles from './page.module.css';

/**
 * Dashboard Page
 * Main dashboard displaying KPIs, sales chart, and recent transactions
 * Integrates with real API endpoints
 */
export default function DashboardPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const {
    summary,
    salesChart,
    transactions,
    isLoading,
    error,
    fetchAll,
    clearError,
  } = useDashboard();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, authLoading, router]);

  const handleTotalOrdersClick = () => {
    router.push('/customers?view=orders');
  };

  const handleActiveCustomersClick = () => {
    router.push('/customers?filter=active');
  };

  if (authLoading) {
    return (
      <MainLayout>
        <div className={styles.loadingContainer}>
          <Spin size="large" tip="Loading..." />
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className={styles.container}>
        {/* Header with refresh button */}
        <div className={styles.header}>
          <h1>Dashboard</h1>
          <Button
            type="primary"
            icon={<ReloadOutlined />}
            onClick={fetchAll}
            loading={isLoading}
          >
            Refresh
          </Button>
        </div>

        {/* Error State */}
        {error && (
          <div className={styles.errorSection}>
            <ErrorFallback
              error={error}
              onRetry={fetchAll}
              title="Failed to Load Dashboard"
              description="Please try again or contact support if the problem persists."
            />
          </div>
        )}

        {!error && (
          <>
            {/* KPI Cards Row */}
            <div className={styles.section}>
              <Row gutter={[24, 24]}>
                {isLoading && !summary ? (
                  <>
                    <Col xs={24} sm={12} lg={6}>
                      <KPICardSkeleton />
                    </Col>
                    <Col xs={24} sm={12} lg={6}>
                      <KPICardSkeleton />
                    </Col>
                    <Col xs={24} sm={12} lg={6}>
                      <KPICardSkeleton />
                    </Col>
                    <Col xs={24} sm={12} lg={6}>
                      <KPICardSkeleton />
                    </Col>
                  </>
                ) : (
                  summary && (
                    <>
                      <Col xs={24} sm={12} lg={6}>
                        <KPICard
                          title="Total Revenue"
                          value={summary.totalRevenue}
                          icon={<DollarOutlined />}
                          color="#1890ff"
                          prefix="$"
                          growth={summary.growth.revenue}
                        />
                      </Col>
                      <Col xs={24} sm={12} lg={6}>
                        <KPICard
                          title="Total Orders"
                          value={summary.totalOrders}
                          icon={<ShoppingCartOutlined />}
                          color="#52c41a"
                          growth={summary.growth.orders}
                          onClick={handleTotalOrdersClick}
                        />
                      </Col>
                      <Col xs={24} sm={12} lg={6}>
                        <KPICard
                          title="Active Customers"
                          value={summary.activeCustomers}
                          icon={<UserOutlined />}
                          color="#faad14"
                          growth={summary.growth.customers}
                          onClick={handleActiveCustomersClick}
                        />
                      </Col>
                      <Col xs={24} sm={12} lg={6}>
                        <KPICard
                          title="Conversion Rate"
                          value={summary.conversionRate}
                          icon={<PercentageOutlined />}
                          color="#eb2f96"
                          suffix="%"
                        />
                      </Col>
                    </>
                  )
                )}
              </Row>
            </div>

            {/* Charts and Tables Row */}
            <div className={styles.section}>
              <Row gutter={[24, 24]}>
                <Col xs={24} lg={14}>
                  {isLoading && !salesChart ? (
                    <SalesChartSkeleton />
                  ) : (
                    <SalesChart data={salesChart} />
                  )}
                </Col>
                <Col xs={24} lg={10}>
                  <div className={styles.statsCard}>
                    <h3>Quick Stats</h3>
                    {isLoading && !summary ? (
                      <Spin />
                    ) : (
                      summary && (
                        <div className={styles.statsList}>
                          <div className={styles.stat}>
                            <span>Average Order Value</span>
                            <strong>
                              ${(summary.totalRevenue / summary.totalOrders).toFixed(2)}
                            </strong>
                          </div>
                          <div className={styles.stat}>
                            <span>Orders per Customer</span>
                            <strong>
                              {(summary.totalOrders / summary.activeCustomers).toFixed(2)}
                            </strong>
                          </div>
                          <div className={styles.stat}>
                            <span>Conversion Rate</span>
                            <strong>{summary.conversionRate}%</strong>
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </Col>
              </Row>
            </div>

            {/* Transactions Table */}
            <div className={styles.section}>
              {isLoading && !transactions ? (
                <TransactionsTableSkeleton />
              ) : (
                <TransactionsTable transactions={transactions} />
              )}
            </div>
          </>
        )}
      </div>
    </MainLayout>
  );
}
