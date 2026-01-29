'use client';

import React, { useMemo } from 'react';
import { Layout, Menu, Button, Dropdown, Avatar, Space, Tag } from 'antd';
import {
  DesktopOutlined,
  FileTextOutlined,
  TeamOutlined,
  SettingOutlined,
  LogoutOutlined,
  UserOutlined,
  BarChartOutlined,
  CheckCircleOutlined,
} from '@ant-design/icons';
import { useAuth } from '@/context/auth.context';
import { useRouter } from 'next/navigation';
import { hasPermission, getRoleDisplayName, getRoleColor, UserRole } from '@/services/rbac';
import styles from './Sidebar.module.css';

const { Sider } = Layout;

interface SidebarProps {
  collapsed?: boolean;
  onCollapse?: (collapsed: boolean) => void;
}

/**
 * Sidebar Component
 * Main navigation menu for the ERP application
 * Menu items are filtered based on user role and permissions
 */
export function Sidebar({ collapsed = false, onCollapse }: SidebarProps) {
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  // Build menu items based on user role
  const menuItems = useMemo(() => {
    const userRole = (user?.role || 'team-member') as UserRole;
    const items: any[] = [];

    // Dashboard - Available to all
    items.push({
      key: 'dashboard',
      icon: <DesktopOutlined />,
      label: 'Dashboard',
      onClick: () => router.push('/dashboard'),
    });

    // Reports - Available to team-lead and manager
    if (hasPermission(userRole, 'view_reports')) {
      items.push({
        key: 'reports',
        icon: <BarChartOutlined />,
        label: 'Reports',
        onClick: () => router.push('/reports'),
      });
    }

    // Documents - Available to manager only
    if (userRole === 'manager') {
      items.push({
        key: 'documents',
        icon: <FileTextOutlined />,
        label: 'Documents',
        onClick: () => router.push('/documents'),
      });
    }

    // Team - Available to team-lead and manager
    if (hasPermission(userRole, 'view_team')) {
      items.push({
        key: 'team',
        icon: <TeamOutlined />,
        label: 'Team',
        onClick: () => router.push('/team'),
      });
    }

    // Tasks - Available to all
    items.push({
      key: 'tasks',
      icon: <CheckCircleOutlined />,
      label: 'Tasks',
      onClick: () => router.push('/tasks'),
    });

    // Settings - Available to manager only
    if (hasPermission(userRole, 'manage_settings')) {
      items.push({
        key: 'settings',
        icon: <SettingOutlined />,
        label: 'Settings',
        onClick: () => router.push('/settings'),
      });
    }

    return items;
  }, [user?.role, router]);

  const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'My Profile',
      onClick: () => router.push('/profile'),
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Logout',
      onClick: handleLogout,
    },
  ];

  return (
    <Sider
      trigger={null}
      collapsible
      collapsed={collapsed}
      onCollapse={onCollapse}
      width={200}
      className={styles.sidebar}
      theme="light"
    >
      <div className={styles.logo}>
        <h2>{collapsed ? 'ERP' : 'ERP System'}</h2>
      </div>

      <Menu
        mode="inline"
        defaultSelectedKeys={['dashboard']}
        items={menuItems}
        className={styles.menu}
      />

      <div className={styles.userSection}>
        <Space direction="vertical" style={{ width: '100%' }} size="middle">
          <div className={styles.userInfo}>
            <Avatar icon={<UserOutlined />} />
            {!collapsed && (
              <div className={styles.userName}>
                <p className={styles.name}>{user?.name || 'User'}</p>
                <Tag
                  color={getRoleColor(user?.role as UserRole)}
                  style={{ marginTop: '4px' }}
                >
                  {getRoleDisplayName(user?.role as UserRole)}
                </Tag>
              </div>
            )}
          </div>

          {!collapsed && (
            <Dropdown
              menu={{ items: userMenuItems }}
              placement="topRight"
              trigger={['click']}
            >
              <Button type="text" block>
                Account
              </Button>
            </Dropdown>
          )}
        </Space>
      </div>
    </Sider>
  );
}
