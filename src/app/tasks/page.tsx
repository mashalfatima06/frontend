'use client';

import React, { useEffect, useState } from 'react';
import { Table, Card, Button, Space, Tag, Modal, Form, Input, Select, message, Empty, Spin, Checkbox } from 'antd';
import { PlusOutlined, DeleteOutlined, EditOutlined, CheckOutlined } from '@ant-design/icons';
import { MainLayout } from '@/components/layout/MainLayout';
import { useAuth } from '@/context/auth.context';
import { CanAccess } from '@/components/ui/CanAccess';

interface Task {
  id: string;
  title: string;
  description: string;
  assignee: string;
  priority: 'low' | 'medium' | 'high';
  status: 'todo' | 'in-progress' | 'completed';
  dueDate: string;
  createdBy: string;
}

/**
 * Tasks Page
 * Accessible to all users
 * Team members can only edit their own tasks
 * Team leads and managers can manage all tasks
 */
export default function TasksPage() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [form] = Form.useForm();

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    setLoading(true);
    try {
      // Mock tasks data
      const mockTasks: Task[] = [
        {
          id: '1',
          title: 'Complete Q1 Report',
          description: 'Prepare quarterly report for management',
          assignee: 'John Smith',
          priority: 'high',
          status: 'in-progress',
          dueDate: '2024-12-25',
          createdBy: 'manager@example.com',
        },
        {
          id: '2',
          title: 'Client Call',
          description: 'Call with ABC Corp',
          assignee: 'Sarah Johnson',
          priority: 'medium',
          status: 'todo',
          dueDate: '2024-12-20',
          createdBy: 'lead@example.com',
        },
        {
          id: '3',
          title: 'Data Entry',
          description: 'Update customer records',
          assignee: 'Michael Davis',
          priority: 'low',
          status: 'completed',
          dueDate: '2024-12-18',
          createdBy: 'lead@example.com',
        },
        {
          id: '4',
          title: 'System Upgrade',
          description: 'Implement new CRM system',
          assignee: 'Emily Wilson',
          priority: 'high',
          status: 'in-progress',
          dueDate: '2024-12-31',
          createdBy: 'manager@example.com',
        },
      ];
      setTasks(mockTasks);
    } catch (error) {
      message.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const canCreateTask = user?.role === 'manager' || user?.role === 'team-lead';
  const canEditTask = (task: Task) => {
    return (
      canCreateTask ||
      task.assignee === user?.name
    );
  };

  const handleAddTask = () => {
    setEditingTask(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEditTask = (task: Task) => {
    if (!canEditTask(task)) {
      message.error('You can only edit your own tasks');
      return;
    }
    setEditingTask(task);
    form.setFieldsValue(task);
    setIsModalVisible(true);
  };

  const handleCompleteTask = (id: string) => {
    setTasks(
      tasks.map(t =>
        t.id === id
          ? { ...t, status: 'completed' as const }
          : t
      )
    );
    message.success('Task completed');
  };

  const handleDeleteTask = (id: string) => {
    Modal.confirm({
      title: 'Delete Task',
      content: 'Are you sure you want to delete this task?',
      okText: 'Delete',
      cancelText: 'Cancel',
      okButtonProps: { danger: true },
      onOk: () => {
        setTasks(tasks.filter(t => t.id !== id));
        message.success('Task deleted');
      },
    });
  };

  const handleSave = async (values: any) => {
    try {
      if (editingTask) {
        setTasks(
          tasks.map(t =>
            t.id === editingTask.id
              ? {
                ...editingTask,
                ...values,
                createdBy: editingTask.createdBy,
              }
              : t
          )
        );
        message.success('Task updated');
      } else {
        const newTask: Task = {
          id: Date.now().toString(),
          ...values,
          status: 'todo',
          createdBy: user?.email || 'unknown',
        };
        setTasks([...tasks, newTask]);
        message.success('Task created');
      }
      setIsModalVisible(false);
      form.resetFields();
    } catch (error) {
      message.error('Failed to save task');
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'red';
      case 'medium':
        return 'orange';
      case 'low':
        return 'green';
      default:
        return 'default';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'todo':
        return 'default';
      case 'in-progress':
        return 'processing';
      case 'completed':
        return 'success';
      default:
        return 'default';
    }
  };

  const columns = [
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
      width: 200,
    },
    {
      title: 'Assignee',
      dataIndex: 'assignee',
      key: 'assignee',
      width: 150,
    },
    {
      title: 'Priority',
      dataIndex: 'priority',
      key: 'priority',
      render: (priority: string) => (
        <Tag color={getPriorityColor(priority)}>
          {priority.toUpperCase()}
        </Tag>
      ),
      width: 100,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={getStatusColor(status)}>
          {status.replace('-', ' ').toUpperCase()}
        </Tag>
      ),
      width: 120,
    },
    {
      title: 'Due Date',
      dataIndex: 'dueDate',
      key: 'dueDate',
      width: 120,
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: Task) => (
        <Space>
          {record.status !== 'completed' && (
            <Button
              type="primary"
              size="small"
              icon={<CheckOutlined />}
              onClick={() => handleCompleteTask(record.id)}
            >
              Complete
            </Button>
          )}
          <Button
            type="default"
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleEditTask(record)}
            disabled={!canEditTask(record)}
          >
            Edit
          </Button>
          <CanAccess permission="manage_team">
            <Button
              danger
              size="small"
              icon={<DeleteOutlined />}
              onClick={() => handleDeleteTask(record.id)}
            >
              Delete
            </Button>
          </CanAccess>
        </Space>
      ),
      width: 250,
    },
  ];

  return (
    <MainLayout>
      <div style={{ padding: '24px' }}>
        <Card
          title={
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2>Tasks</h2>
              <CanAccess permission="edit_tasks">
                <Button
                  type="primary"
                  icon={<PlusOutlined />}
                  onClick={handleAddTask}
                  disabled={!canCreateTask}
                >
                  Create Task
                </Button>
              </CanAccess>
            </div>
          }
        >
          {loading ? (
            <Spin />
          ) : tasks.length === 0 ? (
            <Empty description="No tasks" />
          ) : (
            <Table
              columns={columns}
              dataSource={tasks}
              rowKey="id"
              pagination={{
                pageSize: 10,
                showSizeChanger: true,
                showTotal: (total) => `Total: ${total} tasks`,
              }}
            />
          )}
        </Card>

        <Modal
          title={editingTask ? 'Edit Task' : 'Create Task'}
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
              label="Title"
              name="title"
              rules={[{ required: true, message: 'Please enter task title' }]}
            >
              <Input />
            </Form.Item>

            <Form.Item
              label="Description"
              name="description"
              rules={[{ required: true, message: 'Please enter description' }]}
            >
              <Input.TextArea rows={3} />
            </Form.Item>

            <Form.Item
              label="Assignee"
              name="assignee"
              rules={[{ required: true, message: 'Please select assignee' }]}
            >
              <Select
                options={[
                  { label: 'John Smith', value: 'John Smith' },
                  { label: 'Sarah Johnson', value: 'Sarah Johnson' },
                  { label: 'Michael Davis', value: 'Michael Davis' },
                  { label: 'Emily Wilson', value: 'Emily Wilson' },
                ]}
              />
            </Form.Item>

            <Form.Item
              label="Priority"
              name="priority"
              rules={[{ required: true, message: 'Please select priority' }]}
            >
              <Select
                options={[
                  { label: 'Low', value: 'low' },
                  { label: 'Medium', value: 'medium' },
                  { label: 'High', value: 'high' },
                ]}
              />
            </Form.Item>

            <Form.Item
              label="Due Date"
              name="dueDate"
              rules={[{ required: true, message: 'Please enter due date' }]}
            >
              <Input type="date" />
            </Form.Item>
          </Form>
        </Modal>
      </div>
    </MainLayout>
  );
}
