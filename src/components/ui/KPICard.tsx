'use client';

import React from 'react';
import { Card, Statistic, Skeleton, Space } from 'antd';
import {
  ArrowUpOutlined,
  ArrowDownOutlined,
  DollarOutlined,
  ShoppingCartOutlined,
  UserOutlined,
  PercentageOutlined,
} from '@ant-design/icons';
import styles from './KPICard.module.css';

interface KPICardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  color: string;
  suffix?: string;
  prefix?: string;
  growth?: number;
  loading?: boolean;
  onClick?: () => void;
}

/**
 * KPI Card Component
 * Displays key performance indicators with optional growth indicators
 */
export function KPICard({
  title,
  value,
  icon,
  color,
  suffix,
  prefix,
  growth,
  loading,
  onClick,
}: KPICardProps) {
  return (
    <Card className={styles.card} hoverable loading={loading} onClick={onClick} style={{ cursor: onClick ? 'pointer' : 'default' }}>
      <div className={styles.cardContent}>
        <div className={styles.iconWrapper} style={{ backgroundColor: color }}>
          {icon}
        </div>
        <div className={styles.statWrapper}>
          <Statistic
            title={title}
            value={value}
            suffix={suffix}
            prefix={prefix}
            valueStyle={{ fontSize: '24px', fontWeight: '600' }}
          />
          {growth !== undefined && (
            <div
              className={`${styles.growth} ${
                growth >= 0 ? styles.positive : styles.negative
              }`}
            >
              {growth >= 0 ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
              <span>{Math.abs(growth)}%</span>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}

/**
 * KPI Card Skeleton Loader
 */
export function KPICardSkeleton() {
  return (
    <Card className={styles.card}>
      <Skeleton active paragraph={{ rows: 2 }} />
    </Card>
  );
}
