'use client';

import React, { useState } from 'react';
import { Layout } from 'antd';
import { Sidebar } from './Sidebar';
import { TopHeader } from './Header';
import styles from './MainLayout.module.css';

const { Content } = Layout;

interface MainLayoutProps {
  children: React.ReactNode;
}

/**
 * Main Layout Component
 * Provides sidebar and header for authenticated pages
 */
export function MainLayout({ children }: MainLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Layout className={styles.layout}>
      <Sidebar collapsed={collapsed} onCollapse={setCollapsed} />
      <Layout>
        <TopHeader collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
        <Content className={styles.content}>
          {children}
        </Content>
      </Layout>
    </Layout>
  );
}
