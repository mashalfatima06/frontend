'use client';

import React from 'react';
import { Card, Table, Skeleton, Empty } from 'antd';
import { SalesChartData } from '@/services/dashboard.service';
import styles from './SalesChart.module.css';

interface SalesChartProps {
  data: SalesChartData[] | null;
  loading?: boolean;
}

/**
 * Sales Chart Component
 * Displays sales data in a table format with visualization
 * Note: For advanced charting, consider integrating Recharts or Chart.js
 */
export function SalesChart({ data, loading = false }: SalesChartProps) {
  if (!data || data.length === 0) {
    return (
      <Card title="Sales Overview">
        <Empty description="No sales data available" />
      </Card>
    );
  }

  const maxSales = Math.max(...data.map((d) => d.sales), 1);
  const maxRevenue = Math.max(...data.map((d) => d.revenue), 1);

  return (
    <Card
      title="Sales Overview"
      loading={loading}
      className={styles.card}
    >
      <div className={styles.chartContainer}>
        {data.map((item, index) => (
          <div key={index} className={styles.barItem}>
            <div className={styles.month}>{item.month}</div>
            <div className={styles.bars}>
              <div className={styles.barWrapper}>
                <div
                  className={styles.bar}
                  style={{
                    width: `${(item.sales / maxSales) * 100}%`,
                    backgroundColor: '#1890ff',
                  }}
                />
                <div className={styles.label}>Sales: {item.sales}</div>
              </div>
              <div className={styles.barWrapper}>
                <div
                  className={styles.bar}
                  style={{
                    width: `${(item.revenue / maxRevenue) * 100}%`,
                    backgroundColor: '#52c41a',
                  }}
                />
                <div className={styles.label}>Revenue: ${item.revenue}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.legend}>
        <div className={styles.legendItem}>
          <div
            className={styles.legendColor}
            style={{ backgroundColor: '#1890ff' }}
          />
          <span>Sales</span>
        </div>
        <div className={styles.legendItem}>
          <div
            className={styles.legendColor}
            style={{ backgroundColor: '#52c41a' }}
          />
          <span>Revenue</span>
        </div>
      </div>
    </Card>
  );
}

/**
 * Sales Chart Skeleton Loader
 */
export function SalesChartSkeleton() {
  return (
    <Card title="Sales Overview">
      <Skeleton active paragraph={{ rows: 6 }} />
    </Card>
  );
}
