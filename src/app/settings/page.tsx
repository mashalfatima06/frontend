'use client';

import React, { useState } from 'react';
import { Card, Form, Input, Select, Switch, Button, Divider, Space, message, Tabs, Row, Col } from 'antd';
import { SaveOutlined, UndoOutlined } from '@ant-design/icons';
import { MainLayout } from '@/components/layout/MainLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';

/**
 * Settings Page
 * System configuration and preferences
 * Accessible only to managers
 */
export default function SettingsPage() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSave = async (values: any) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      console.log('Settings saved:', values);
      message.success('Settings saved successfully');
    } catch (error) {
      message.error('Failed to save settings');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    form.resetFields();
    message.info('Settings reset');
  };

  return (
    <ProtectedRoute requiredRole="manager">
      <MainLayout>
        <div style={{ padding: '24px', maxWidth: '1000px' }}>
          <h1>System Settings</h1>
          <p style={{ color: '#666', marginBottom: '24px' }}>
            Manage system configuration and preferences
          </p>

          <Tabs
            items={[
              {
                key: 'general',
                label: 'General Settings',
                children: (
                  <Card>
                    <Form
                      form={form}
                      layout="vertical"
                      onFinish={handleSave}
                      initialValues={{
                        companyName: 'Your Company Name',
                        companyEmail: 'contact@company.com',
                        timeZone: 'UTC',
                        dateFormat: 'MM/DD/YYYY',
                        language: 'en',
                      }}
                    >
                      <Form.Item
                        label="Company Name"
                        name="companyName"
                        rules={[{ required: true, message: 'Please enter company name' }]}
                      >
                        <Input />
                      </Form.Item>

                      <Form.Item
                        label="Company Email"
                        name="companyEmail"
                        rules={[
                          { required: true, message: 'Please enter email' },
                          { type: 'email', message: 'Invalid email' },
                        ]}
                      >
                        <Input />
                      </Form.Item>

                      <Row gutter={16}>
                        <Col xs={24} sm={12}>
                          <Form.Item
                            label="Time Zone"
                            name="timeZone"
                            rules={[{ required: true }]}
                          >
                            <Select
                              options={[
                                { label: 'UTC', value: 'UTC' },
                                { label: 'EST', value: 'EST' },
                                { label: 'CST', value: 'CST' },
                                { label: 'PST', value: 'PST' },
                              ]}
                            />
                          </Form.Item>
                        </Col>
                        <Col xs={24} sm={12}>
                          <Form.Item
                            label="Date Format"
                            name="dateFormat"
                            rules={[{ required: true }]}
                          >
                            <Select
                              options={[
                                { label: 'MM/DD/YYYY', value: 'MM/DD/YYYY' },
                                { label: 'DD/MM/YYYY', value: 'DD/MM/YYYY' },
                                { label: 'YYYY-MM-DD', value: 'YYYY-MM-DD' },
                              ]}
                            />
                          </Form.Item>
                        </Col>
                      </Row>

                      <Form.Item
                        label="Language"
                        name="language"
                        rules={[{ required: true }]}
                      >
                        <Select
                          options={[
                            { label: 'English', value: 'en' },
                            { label: 'Spanish', value: 'es' },
                            { label: 'French', value: 'fr' },
                            { label: 'German', value: 'de' },
                          ]}
                        />
                      </Form.Item>

                      <Divider />

                      <Space>
                        <Button
                          type="primary"
                          icon={<SaveOutlined />}
                          loading={loading}
                          onClick={() => form.submit()}
                        >
                          Save Settings
                        </Button>
                        <Button
                          icon={<UndoOutlined />}
                          onClick={handleReset}
                        >
                          Reset
                        </Button>
                      </Space>
                    </Form>
                  </Card>
                ),
              },
              {
                key: 'security',
                label: 'Security Settings',
                children: (
                  <Card>
                    <Form
                      layout="vertical"
                      initialValues={{
                        twoFactorAuth: false,
                        sessionTimeout: 30,
                        passwordExpiry: 90,
                      }}
                    >
                      <Form.Item
                        label="Two-Factor Authentication"
                        name="twoFactorAuth"
                        valuePropName="checked"
                      >
                        <Switch />
                      </Form.Item>

                      <Form.Item
                        label="Session Timeout (minutes)"
                        name="sessionTimeout"
                      >
                        <Input type="number" min={5} max={480} />
                      </Form.Item>

                      <Form.Item
                        label="Password Expiry (days)"
                        name="passwordExpiry"
                      >
                        <Input type="number" min={30} max={365} />
                      </Form.Item>

                      <Divider />

                      <Button type="primary">
                        Update Security Settings
                      </Button>
                    </Form>
                  </Card>
                ),
              },
              {
                key: 'notifications',
                label: 'Notification Settings',
                children: (
                  <Card>
                    <Form layout="vertical">
                      <Form.Item
                        label="Email Notifications"
                        name="emailNotifications"
                        valuePropName="checked"
                        initialValue={true}
                      >
                        <Switch />
                      </Form.Item>

                      <Form.Item
                        label="Task Reminders"
                        name="taskReminders"
                        valuePropName="checked"
                        initialValue={true}
                      >
                        <Switch />
                      </Form.Item>

                      <Form.Item
                        label="Daily Summary"
                        name="dailySummary"
                        valuePropName="checked"
                        initialValue={false}
                      >
                        <Switch />
                      </Form.Item>

                      <Form.Item
                        label="System Alerts"
                        name="systemAlerts"
                        valuePropName="checked"
                        initialValue={true}
                      >
                        <Switch />
                      </Form.Item>

                      <Divider />

                      <Button type="primary">
                        Save Notification Preferences
                      </Button>
                    </Form>
                  </Card>
                ),
              },
            ]}
          />
        </div>
      </MainLayout>
    </ProtectedRoute>
  );
}
