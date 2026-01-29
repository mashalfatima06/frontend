'use client';

import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Select, DatePicker, Button, Statistic, Empty, Spin, Space } from 'antd';
import { DownloadOutlined, FilterOutlined } from '@ant-design/icons';
import { MainLayout } from '@/components/layout/MainLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import dayjs from 'dayjs';

/**
 * Reports Page
 * Accessible to team leads and managers
 * Displays analytics and reporting data
 */
export default function ReportsPage() {
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState<[any, any] | null>(null);
  const [department, setDepartment] = useState<string | null>(null);

  useEffect(() => {
    // Simulate loading reports
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const handleExport = () => {
    console.log('Exporting reports...');
  };

  if (loading) {
    return (
      <MainLayout>
        <div style={{ padding: '24px', textAlign: 'center' }}>
          <Spin size="large" tip="Loading reports..." />
        </div>
      </MainLayout>
    );
  }

  return (
    <ProtectedRoute requiredPermission="view_reports">
      <MainLayout>
        <div style={{ padding: '24px' }}>
          {/* Header */}
          <div style={{ marginBottom: '24px' }}>
            <h1>Reports & Analytics</h1>
            <p style={{ color: '#666' }}>View and export team performance reports</p>
          </div>

          {/* Filters */}
          <Card style={{ marginBottom: '24px' }}>
            <Space>
              <Select
                placeholder="Select Department"
                style={{ width: 200 }}
                onChange={setDepartment}
                options={[
                  { label: 'All Departments', value: null },
                  { label: 'Sales', value: 'sales' },
                  { label: 'Marketing', value: 'marketing' },
                  { label: 'Operations', value: 'operations' },
                ]}
              />

              <DatePicker.RangePicker
                value={dateRange}
                onChange={(dates) => setDateRange(dates as [any, any])}
                presets={[
                  { label: 'Last 7 Days', value: [dayjs().add(-7, 'd'), dayjs()] },
                  { label: 'Last 30 Days', value: [dayjs().add(-30, 'd'), dayjs()] },
                  { label: 'Last 3 Months', value: [dayjs().add(-3, 'month'), dayjs()] },
                  { label: 'Last Year', value: [dayjs().add(-1, 'year'), dayjs()] },
                ]}
              />

              <Button type="primary" icon={<DownloadOutlined />} onClick={handleExport}>
                Export
              </Button>
            </Space>
          </Card>

          {/* KPI Section */}
          <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic
                  title="Total Revenue"
                  value={245680}
                  prefix="$"
                  valueStyle={{ color: '#1890ff' }}
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic
                  title="Total Orders"
                  value={1203}
                  valueStyle={{ color: '#52c41a' }}
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic
                  title="Conversion Rate"
                  value={62.5}
                  suffix="%"
                  valueStyle={{ color: '#faad14' }}
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic
                  title="Avg Order Value"
                  value={204}
                  prefix="$"
                  valueStyle={{ color: '#f5222d' }}
                />
              </Card>
            </Col>
          </Row>

          {/* Charts Section */}
          <Row gutter={[16, 16]}>
            <Col xs={24} lg={12}>
              <Card title="Revenue Trend" style={{ height: '400px' }}>
                <p style={{ color: '#999', textAlign: 'center', marginTop: '150px' }}>
                  Chart visualization coming soon
                </p>
              </Card>
            </Col>
            <Col xs={24} lg={12}>
              <Card title="Department Performance" style={{ height: '400px' }}>
                <p style={{ color: '#999', textAlign: 'center', marginTop: '150px' }}>
                  Chart visualization coming soon
                </p>
              </Card>
            </Col>
          </Row>
        </div>
      </MainLayout>
    </ProtectedRoute>
  );
}
