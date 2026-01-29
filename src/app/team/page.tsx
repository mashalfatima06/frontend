'use client';

import React, { useEffect, useState } from 'react';
import { Table, Card, Button, Space, Tag, Modal, Form, Input, Select, message, Empty, Spin } from 'antd';
import { PlusOutlined, DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { MainLayout } from '@/components/layout/MainLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { CanAccess } from '@/components/ui/CanAccess';
import { useAuth } from '@/context/auth.context';
import { getRoleColor, getRoleDisplayName, UserRole, hasPermission } from '@/services/rbac';

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
  joinDate: string;
  status: 'active' | 'inactive';
}

/**
 * Team Management Page
 * Accessible to all team members (view_team permission)
 * Only managers and team leads can manage team members (manage_team permission)
 */
export default function TeamPage() {
  const { user } = useAuth();
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
  const [form] = Form.useForm();

  useEffect(() => {
    // Load team members
    loadTeamMembers();
  }, []);

  const loadTeamMembers = async () => {
    setLoading(true);
    try {
      // Mock team members data
      const mockMembers: TeamMember[] = [
        {
          id: '1',
          name: 'John Smith',
          email: 'john.smith@example.com',
          role: 'team-member',
          department: 'Sales',
          joinDate: '2024-01-15',
          status: 'active',
        },
        {
          id: '2',
          name: 'Sarah Johnson',
          email: 'sarah.johnson@example.com',
          role: 'team-member',
          department: 'Marketing',
          joinDate: '2024-02-20',
          status: 'active',
        },
        {
          id: '3',
          name: 'Michael Davis',
          email: 'michael.davis@example.com',
          role: 'team-member',
          department: 'Operations',
          joinDate: '2024-03-10',
          status: 'active',
        },
        {
          id: '4',
          name: 'Emily Wilson',
          email: 'emily.wilson@example.com',
          role: 'team-lead',
          department: 'Sales',
          joinDate: '2023-11-05',
          status: 'active',
        },
      ];
      setMembers(mockMembers);
    } catch (error) {
      message.error('Failed to load team members');
    } finally {
      setLoading(false);
    }
  };

  const handleAddMember = () => {
    setEditingMember(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEditMember = (member: TeamMember) => {
    setEditingMember(member);
    form.setFieldsValue(member);
    setIsModalVisible(true);
  };

  const handleDeleteMember = (id: string) => {
    Modal.confirm({
      title: 'Delete Team Member',
      content: 'Are you sure you want to remove this team member?',
      okText: 'Delete',
      cancelText: 'Cancel',
      okButtonProps: { danger: true },
      onOk: () => {
        setMembers(members.filter(m => m.id !== id));
        message.success('Team member removed');
      },
    });
  };

  const handleSave = async (values: any) => {
    try {
      if (editingMember) {
        setMembers(
          members.map(m =>
            m.id === editingMember.id
              ? { ...editingMember, ...values }
              : m
          )
        );
        message.success('Team member updated');
      } else {
        const newMember: TeamMember = {
          id: Date.now().toString(),
          ...values,
          joinDate: new Date().toISOString().split('T')[0],
          status: 'active',
        };
        setMembers([...members, newMember]);
        message.success('Team member added');
      }
      setIsModalVisible(false);
      form.resetFields();
    } catch (error) {
      message.error('Failed to save team member');
    }
  };

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      width: 200,
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
      width: 250,
    },
    {
      title: 'Role',
      dataIndex: 'role',
      key: 'role',
      render: (role: UserRole) => (
        <Tag color={getRoleColor(role)}>
          {getRoleDisplayName(role)}
        </Tag>
      ),
      width: 150,
    },
    {
      title: 'Department',
      dataIndex: 'department',
      key: 'department',
      width: 150,
    },
    {
      title: 'Join Date',
      dataIndex: 'joinDate',
      key: 'joinDate',
      width: 120,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'active' ? 'green' : 'red'}>
          {status === 'active' ? 'Active' : 'Inactive'}
        </Tag>
      ),
      width: 100,
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: TeamMember) => {
        const canManage = user ? hasPermission(user.role as UserRole, 'manage_team') : false;
        
        if (!canManage) {
          return <span style={{ color: '#999' }}>View Only</span>;
        }
        
        return (
          <Space>
            <Button
              type="primary"
              size="small"
              icon={<EditOutlined />}
              onClick={() => handleEditMember(record)}
            >
              Edit
            </Button>
            <Button
              danger
              size="small"
              icon={<DeleteOutlined />}
              onClick={() => handleDeleteMember(record.id)}
            >
              Delete
            </Button>
          </Space>
        );
      },
      width: 180,
    },
  ];

  return (
    <ProtectedRoute requiredPermission="view_team">
      <MainLayout>
        <div style={{ padding: '24px' }}>
          <Card
            title={
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2>Team Management</h2>
                <CanAccess permission="manage_team">
                  <Button
                    type="primary"
                    icon={<PlusOutlined />}
                    onClick={handleAddMember}
                  >
                    Add Team Member
                  </Button>
                </CanAccess>
              </div>
            }
          >
            {loading ? (
              <Spin />
            ) : members.length === 0 ? (
              <Empty description="No team members" />
            ) : (
              <Table
                columns={columns}
                dataSource={members}
                rowKey="id"
                pagination={{
                  pageSize: 10,
                  showSizeChanger: true,
                  showTotal: (total) => `Total: ${total} members`,
                }}
              />
            )}
          </Card>

          <Modal
            title={editingMember ? 'Edit Team Member' : 'Add Team Member'}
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
                label="Name"
                name="name"
                rules={[{ required: true, message: 'Please enter name' }]}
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
                label="Role"
                name="role"
                rules={[{ required: true, message: 'Please select role' }]}
              >
                <Select
                  options={[
                    { label: 'Team Member', value: 'team-member' },
                    { label: 'Team Lead', value: 'team-lead' },
                    { label: 'Manager', value: 'manager' },
                  ]}
                />
              </Form.Item>

              <Form.Item
                label="Department"
                name="department"
                rules={[{ required: true, message: 'Please select department' }]}
              >
                <Select
                  options={[
                    { label: 'Sales', value: 'Sales' },
                    { label: 'Marketing', value: 'Marketing' },
                    { label: 'Operations', value: 'Operations' },
                    { label: 'Finance', value: 'Finance' },
                    { label: 'HR', value: 'HR' },
                  ]}
                />
              </Form.Item>
            </Form>
          </Modal>
        </div>
      </MainLayout>
    </ProtectedRoute>
  );
}
