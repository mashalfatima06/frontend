'use client';

import React from 'react';
import { Card, Table, Empty, Skeleton, Tag } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';
import { Transaction } from '@/services/dashboard.service';
import styles from './TransactionsTable.module.css';

interface TransactionsTableProps {
  transactions: Transaction[] | null;
  loading?: boolean;
}

/**
 * Transactions Table Component
 * Displays recent transactions with status indicators
 */
export function TransactionsTable({
  transactions,
  loading = false,
}: TransactionsTableProps) {
  const columns = [
    {
      title: 'Date',
      dataIndex: 'date',
      key: 'date',
      width: '15%',
      render: (date: string) => new Date(date).toLocaleDateString(),
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
      width: '35%',
    },
    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
      width: '15%',
      render: (type: string) => (
        <div className={styles.typeCell}>
          {type === 'income' ? (
            <>
              <ArrowDownOutlined style={{ color: '#52c41a' }} />
              <span style={{ color: '#52c41a' }}>Income</span>
            </>
          ) : (
            <>
              <ArrowUpOutlined style={{ color: '#ff4d4f' }} />
              <span style={{ color: '#ff4d4f' }}>Expense</span>
            </>
          )}
        </div>
      ),
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
      width: '15%',
      render: (amount: number, record: Transaction) => (
        <span
          style={{
            color: record.type === 'income' ? '#52c41a' : '#ff4d4f',
            fontWeight: 600,
          }}
        >
          {record.type === 'income' ? '+' : '-'}${amount.toLocaleString()}
        </span>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: '20%',
      render: (status: string) => {
        let color = 'default';
        if (status === 'completed') color = 'success';
        if (status === 'pending') color = 'processing';
        if (status === 'failed') color = 'error';
        return <Tag color={color}>{status}</Tag>;
      },
    },
  ];

  if (!transactions || transactions.length === 0) {
    return (
      <Card title="Recent Transactions">
        <Empty description="No transactions available" />
      </Card>
    );
  }

  return (
    <Card
      title="Recent Transactions"
      loading={loading}
      className={styles.card}
    >
      <Table
        columns={columns}
        dataSource={transactions}
        pagination={{ pageSize: 10 }}
        rowKey="id"
        className={styles.table}
      />
    </Card>
  );
}

/**
 * Transactions Table Skeleton Loader
 */
export function TransactionsTableSkeleton() {
  return (
    <Card title="Recent Transactions">
      <Skeleton active paragraph={{ rows: 5 }} />
    </Card>
  );
}
