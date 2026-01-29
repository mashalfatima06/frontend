'use client';

import React from 'react';
import { Empty, Button, Space } from 'antd';
import { ReloadOutlined } from '@ant-design/icons';
import styles from './ErrorFallback.module.css';

interface ErrorFallbackProps {
  error: string;
  onRetry: () => void;
  title?: string;
  description?: string;
}

/**
 * Error Fallback Component
 * Displays error message with retry option
 */
export function ErrorFallback({
  error,
  onRetry,
  title = 'Oops! Something went wrong',
  description = 'We encountered an error while loading this content.',
}: ErrorFallbackProps) {
  return (
    <div className={styles.container}>
      <Empty
        description={
          <Space direction="vertical" size="middle" style={{ width: '100%' }}>
            <div>
              <p className={styles.title}>{title}</p>
              <p className={styles.description}>{description}</p>
              <p className={styles.error}>{error}</p>
            </div>
          </Space>
        }
      />
      <Button
        type="primary"
        icon={<ReloadOutlined />}
        onClick={onRetry}
        size="large"
      >
        Try Again
      </Button>
    </div>
  );
}
