'use client';

import React, { useEffect, useState, useMemo } from 'react';
import { Table, Card, Button, Space, Tag, Modal, Form, Input, Select, message, Empty, Spin, Tooltip, Alert } from 'antd';
import { PlusOutlined, DeleteOutlined, EditOutlined, PhoneOutlined, MailOutlined } from '@ant-design/icons';
import { useSearchParams } from 'next/navigation';
import { MainLayout } from '@/components/layout/MainLayout';

interface Customer {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  city: string;
  country: string;
  status: 'active' | 'inactive' | 'prospect';
  totalOrders: number;
  lastContact: string;
}

/**
 * Customers Page
 * Accessible to all users
 * View and manage customer information
 */
export default function CustomersPage() {
  const searchParams = useSearchParams();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [form] = Form.useForm();

  // Get filter and view params from URL
  const filterParam = searchParams.get('filter');
  const viewParam = searchParams.get('view');

  // Filter customers based on URL parameters
  const filteredCustomers = useMemo(() => {
    let result = [...customers];
    
    if (filterParam === 'active') {
      result = result.filter(c => c.status === 'active');
    }
    
    if (viewParam === 'orders') {
      // Sort by total orders descending
      result.sort((a, b) => b.totalOrders - a.totalOrders);
    }
    
    return result;
  }, [customers, filterParam, viewParam]);

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    setLoading(true);
    try {
      // Mock customers data
      const mockCustomers: Customer[] = [
        {
          id: '1',
          name: 'Acme Corporation',
          company: 'ACME Inc.',
          email: 'contact@acme.com',
          phone: '+1 (555) 123-4567',
          city: 'New York',
          country: 'USA',
          status: 'active',
          totalOrders: 15,
          lastContact: '2024-12-20',
        },
        {
          id: '2',
          name: 'Tech Solutions Ltd',
          company: 'Tech Solutions',
          email: 'info@techsolutions.com',
          phone: '+1 (555) 234-5678',
          city: 'San Francisco',
          country: 'USA',
          status: 'active',
          totalOrders: 8,
          lastContact: '2024-12-18',
        },
        {
          id: '3',
          name: 'Global Enterprises',
          company: 'Global Enterprises',
          email: 'sales@global.com',
          phone: '+1 (555) 345-6789',
          city: 'London',
          country: 'UK',
          status: 'active',
          totalOrders: 22,
          lastContact: '2024-12-15',
        },
        {
          id: '4',
          name: 'Innovation Labs',
          company: 'Innovation Labs',
          email: 'hello@innovationlabs.com',
          phone: '+1 (555) 456-7890',
          city: 'Boston',
          country: 'USA',
          status: 'prospect',
          totalOrders: 0,
          lastContact: '2024-12-10',
        },
        {
          id: '5',
          name: 'Future Industries',
          company: 'Future Industries',
          email: 'contact@future.com',
          phone: '+1 (555) 567-8901',
          city: 'Toronto',
          country: 'Canada',
          status: 'inactive',
          totalOrders: 5,
          lastContact: '2024-10-15',
        },
      ];
      setCustomers(mockCustomers);
    } catch (error) {
      message.error('Failed to load customers');
    } finally {
      setLoading(false);
    }
  };

  const handleAddCustomer = () => {
    setEditingCustomer(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEditCustomer = (customer: Customer) => {
    setEditingCustomer(customer);
    form.setFieldsValue(customer);
    setIsModalVisible(true);
  };

  const handleDeleteCustomer = (id: string) => {
    Modal.confirm({
      title: 'Delete Customer',
      content: 'Are you sure you want to delete this customer?',
      okText: 'Delete',
      cancelText: 'Cancel',
      okButtonProps: { danger: true },
      onOk: () => {
        setCustomers(customers.filter(c => c.id !== id));
        message.success('Customer deleted');
      },
    });
  };

  const handleSave = async (values: any) => {
    try {
      if (editingCustomer) {
        setCustomers(
          customers.map(c =>
            c.id === editingCustomer.id
              ? { ...editingCustomer, ...values }
              : c
          )
        );
        message.success('Customer updated');
      } else {
        const newCustomer: Customer = {
          id: Date.now().toString(),
          ...values,
          totalOrders: 0,
          lastContact: new Date().toISOString().split('T')[0],
        };
        setCustomers([...customers, newCustomer]);
        message.success('Customer added');
      }
      setIsModalVisible(false);
      form.resetFields();
    } catch (error) {
      message.error('Failed to save customer');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'green';
      case 'prospect':
        return 'blue';
      case 'inactive':
        return 'red';
      default:
        return 'default';
    }
  };

  const columns = [
    {
      title: 'Company Name',
      dataIndex: 'company',
      key: 'company',
      width: 200,
      render: (company: string, record: Customer) => (
        <Tooltip title={record.name}>
          <span>{company}</span>
        </Tooltip>
      ),
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
      width: 200,
      render: (email: string) => (
        <Space size={2}>
          <MailOutlined />
          <a href={`mailto:${email}`}>{email}</a>
        </Space>
      ),
    },
    {
      title: 'Phone',
      dataIndex: 'phone',
      key: 'phone',
      width: 150,
      render: (phone: string) => (
        <Space size={2}>
          <PhoneOutlined />
          <span>{phone}</span>
        </Space>
      ),
    },
    {
      title: 'Location',
      dataIndex: 'city',
      key: 'location',
      width: 150,
      render: (city: string, record: Customer) => `${city}, ${record.country}`,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={getStatusColor(status)}>
          {status === 'active' ? 'Active' : status === 'prospect' ? 'Prospect' : 'Inactive'}
        </Tag>
      ),
      width: 100,
    },
    {
      title: 'Orders',
      dataIndex: 'totalOrders',
      key: 'totalOrders',
      width: 80,
    },
    {
      title: 'Last Contact',
      dataIndex: 'lastContact',
      key: 'lastContact',
      width: 120,
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: Customer) => (
        <Space>
          <Button
            type="primary"
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleEditCustomer(record)}
          >
            Edit
          </Button>
          <Button
            danger
            size="small"
            icon={<DeleteOutlined />}
            onClick={() => handleDeleteCustomer(record.id)}
          >
            Delete
          </Button>
        </Space>
      ),
      width: 180,
    },
  ];

  return (
    <MainLayout>
      <div style={{ padding: '24px' }}>
        <Card
          title={
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2>
                {viewParam === 'orders' && 'Orders Summary - '}
                {filterParam === 'active' && 'Active '}
                Customers
              </h2>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={handleAddCustomer}
              >
                Add Customer
              </Button>
            </div>
          }
        >
          {(filterParam === 'active' || viewParam === 'orders') && (
            <Alert
              message={
                viewParam === 'orders'
                  ? `Showing ${filteredCustomers.length} customers sorted by total orders`
                  : `Showing ${filteredCustomers.length} active customers`
              }
              type="info"
              showIcon
              style={{ marginBottom: '16px' }}
              closable
            />
          )}
          {loading ? (
            <Spin />
          ) : filteredCustomers.length === 0 ? (
            <Empty description={filterParam === 'active' ? 'No active customers' : 'No customers'} />
          ) : (
            <Table
              columns={columns}
              dataSource={filteredCustomers}
              rowKey="id"
              pagination={{
                pageSize: 10,
                showSizeChanger: true,
                showTotal: (total) => `Total: ${total} customers`,
              }}
            />
          )}
        </Card>

        <Modal
          title={editingCustomer ? 'Edit Customer' : 'Add Customer'}
          open={isModalVisible}
          onOk={() => form.submit()}
          onCancel={() => {
            setIsModalVisible(false);
            form.resetFields();
          }}
        >
          <Form
            form={form}
            layout="vertical"
            onFinish={handleSave}
          >
            <Form.Item
              label="Contact Name"
              name="name"
              rules={[{ required: true, message: 'Please enter name' }]}
            >
              <Input />
            </Form.Item>

            <Form.Item
              label="Company Name"
              name="company"
              rules={[{ required: true, message: 'Please enter company name' }]}
            >
              <Input />
            </Form.Item>

            <Form.Item
              label="Email"
              name="email"
              rules={[
                { required: true, message: 'Please enter email' },
                { type: 'email', message: 'Invalid email' },
              ]}
            >
              <Input />
            </Form.Item>

            <Form.Item
              label="Phone"
              name="phone"
              rules={[{ required: true, message: 'Please enter phone' }]}
            >
              <Input />
            </Form.Item>

            <Form.Item
              label="City"
              name="city"
              rules={[{ required: true, message: 'Please enter city' }]}
            >
              <Input />
            </Form.Item>

            <Form.Item
              label="Country"
              name="country"
              rules={[{ required: true, message: 'Please select country' }]}
            >
              <Select
                options={[
                  { label: 'USA', value: 'USA' },
                  { label: 'Canada', value: 'Canada' },
                  { label: 'UK', value: 'UK' },
                  { label: 'Germany', value: 'Germany' },
                  { label: 'France', value: 'France' },
                  { label: 'Other', value: 'Other' },
                ]}
              />
            </Form.Item>

            <Form.Item
              label="Status"
              name="status"
              rules={[{ required: true, message: 'Please select status' }]}
            >
              <Select
                options={[
                  { label: 'Active', value: 'active' },
                  { label: 'Prospect', value: 'prospect' },
                  { label: 'Inactive', value: 'inactive' },
                ]}
              />
            </Form.Item>
          </Form>
        </Modal>
      </div>
    </MainLayout>
  );
}
