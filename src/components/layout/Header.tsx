'use client';

import React from 'react';
import { Layout, Button } from 'antd';
import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';
import styles from './Header.module.css';

const { Header } = Layout;

interface TopHeaderProps {
  collapsed: boolean;
  onToggle: () => void;
}

/**
 * Top Header Component
 * Contains app title and navigation toggles
 */
export function TopHeader({ collapsed, onToggle }: TopHeaderProps) {
  return (
    <Header className={styles.header}>
      <Button
        type="text"
        icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
        onClick={onToggle}
        style={{ fontSize: '16px', width: 64, height: 64 }}
      />
      <h1 className={styles.title}>Enterprise Resource Planning</h1>
    </Header>
  );
}
