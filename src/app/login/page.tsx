'use client';

import React, { useState, useEffect } from 'react';
import { Form, Input, Button, Card, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useAuth } from '@/context/auth.context';
import { useRouter } from 'next/navigation';
import styles from './page.module.css';

interface LoginFormValues {
  email: string;
  password: string;
}

/**
 * Login Page
 * Handles user authentication
 */
export default function LoginPage() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [redirect, setRedirect] = useState('/dashboard');
  const { login, isAuthenticated } = useAuth();
  const router = useRouter();

  // Get redirect URL from query params (client-side only)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      setRedirect(params.get('redirect') || '/dashboard');
    }
  }, []);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      router.push(redirect);
    }
  }, [isAuthenticated, router, redirect]);

  const handleLogin = async (values: LoginFormValues) => {
    setLoading(true);
    setError(null);
    try {
      await login({
        email: values.email,
        password: values.password,
      });
      message.success('Login successful!');
      router.push(redirect);
    } catch (err: any) {
      const errorMessage = err.message || 'Login failed. Please try again.';
      setError(errorMessage);
      message.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <Card className={styles.card}>
          <div className={styles.header}>
            <h1 className={styles.title}>ERP System</h1>
            <p className={styles.subtitle}>Enterprise Resource Planning</p>
          </div>

          <Form
            form={form}
            layout="vertical"
            onFinish={handleLogin}
            autoComplete="off"
            disabled={loading}
          >
            <Form.Item
              name="email"
              label="Email Address"
              rules={[
                { required: true, message: 'Please enter your email' },
                { type: 'email', message: 'Please enter a valid email' },
              ]}
            >
              <Input
                prefix={<UserOutlined />}
                placeholder="your.email@company.com"
                size="large"
              />
            </Form.Item>

            <Form.Item
              name="password"
              label="Password"
              rules={[{ required: true, message: 'Please enter your password' }]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Enter your password"
                size="large"
              />
            </Form.Item>

            {error && <div className={styles.error}>{error}</div>}

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                block
                size="large"
                loading={loading}
              >
                {loading ? 'Logging in...' : 'Login'}
              </Button>
            </Form.Item>
          </Form>

          <div className={styles.footer}>
            <p className={styles.demoHint}>
              Demo Credentials:
              <br />
              Email: <code>demo@example.com</code>
              <br />
              Password: <code>password123</code>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
