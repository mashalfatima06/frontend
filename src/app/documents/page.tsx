'use client';

import React, { useEffect, useState } from 'react';
import { Table, Card, Button, Space, Tag, Modal, Form, Input, Select, message, Empty, Spin, Upload, Badge } from 'antd';
import { PlusOutlined, DeleteOutlined, EditOutlined, DownloadOutlined, FileOutlined } from '@ant-design/icons';
import { MainLayout } from '@/components/layout/MainLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';

interface Document {
  id: string;
  name: string;
  type: 'pdf' | 'doc' | 'xlsx' | 'image' | 'other';
  size: string;
  uploadedBy: string;
  uploadDate: string;
  category: string;
  status: 'active' | 'archived';
}

/**
 * Documents Page
 * Accessible to managers only
 * View, upload, and manage documents
 */
export default function DocumentsPage() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingDoc, setEditingDoc] = useState<Document | null>(null);
  const [form] = Form.useForm();

  useEffect(() => {
    loadDocuments();
  }, []);

  const loadDocuments = async () => {
    setLoading(true);
    try {
      // Mock documents data
      const mockDocuments: Document[] = [
        {
          id: '1',
          name: 'Q1 Financial Report.pdf',
          type: 'pdf',
          size: '2.4 MB',
          uploadedBy: 'John Smith',
          uploadDate: '2024-12-15',
          category: 'Financial',
          status: 'active',
        },
        {
          id: '2',
          name: 'Company Handbook.docx',
          type: 'doc',
          size: '1.2 MB',
          uploadedBy: 'HR Department',
          uploadDate: '2024-11-20',
          category: 'HR',
          status: 'active',
        },
        {
          id: '3',
          name: 'Budget 2024.xlsx',
          type: 'xlsx',
          size: '850 KB',
          uploadedBy: 'Finance Team',
          uploadDate: '2024-12-01',
          category: 'Finance',
          status: 'active',
        },
        {
          id: '4',
          name: 'Team Photo 2024.png',
          type: 'image',
          size: '5.6 MB',
          uploadedBy: 'Marketing',
          uploadDate: '2024-12-10',
          category: 'Marketing',
          status: 'active',
        },
        {
          id: '5',
          name: 'Sales Strategy.pdf',
          type: 'pdf',
          size: '1.8 MB',
          uploadedBy: 'Sales Manager',
          uploadDate: '2024-12-18',
          category: 'Sales',
          status: 'active',
        },
      ];
      setDocuments(mockDocuments);
    } catch (error) {
      message.error('Failed to load documents');
    } finally {
      setLoading(false);
    }
  };

  const handleAddDocument = () => {
    setEditingDoc(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEditDocument = (doc: Document) => {
    setEditingDoc(doc);
    form.setFieldsValue(doc);
    setIsModalVisible(true);
  };

  const handleDeleteDocument = (id: string) => {
    Modal.confirm({
      title: 'Delete Document',
      content: 'Are you sure you want to delete this document?',
      okText: 'Delete',
      cancelText: 'Cancel',
      okButtonProps: { danger: true },
      onOk: () => {
        setDocuments(documents.filter(d => d.id !== id));
        message.success('Document deleted');
      },
    });
  };

  const handleDownload = (name: string) => {
    message.success(`Downloading ${name}...`);
  };

  const handleSave = async (values: any) => {
    try {
      if (editingDoc) {
        setDocuments(
          documents.map(d =>
            d.id === editingDoc.id
              ? { ...editingDoc, ...values }
              : d
          )
        );
        message.success('Document updated');
      } else {
        const newDoc: Document = {
          id: Date.now().toString(),
          ...values,
          uploadDate: new Date().toISOString().split('T')[0],
          status: 'active',
          uploadedBy: 'Current User',
        };
        setDocuments([...documents, newDoc]);
        message.success('Document uploaded');
      }
      setIsModalVisible(false);
      form.resetFields();
    } catch (error) {
      message.error('Failed to save document');
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'pdf':
        return 'red';
      case 'doc':
        return 'blue';
      case 'xlsx':
        return 'green';
      case 'image':
        return 'purple';
      default:
        return 'default';
    }
  };

  const columns = [
    {
      title: 'Document Name',
      dataIndex: 'name',
      key: 'name',
      width: 250,
      render: (name: string, record: Document) => (
        <Space>
          <FileOutlined />
          <span>{name}</span>
        </Space>
      ),
    },
    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
      render: (type: string) => (
        <Tag color={getTypeColor(type)}>
          {type.toUpperCase()}
        </Tag>
      ),
      width: 100,
    },
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category',
      width: 120,
    },
    {
      title: 'Size',
      dataIndex: 'size',
      key: 'size',
      width: 100,
    },
    {
      title: 'Uploaded By',
      dataIndex: 'uploadedBy',
      key: 'uploadedBy',
      width: 150,
    },
    {
      title: 'Date',
      dataIndex: 'uploadDate',
      key: 'uploadDate',
      width: 120,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'active' ? 'green' : 'orange'}>
          {status === 'active' ? 'Active' : 'Archived'}
        </Tag>
      ),
      width: 100,
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: Document) => (
        <Space>
          <Button
            type="primary"
            size="small"
            icon={<DownloadOutlined />}
            onClick={() => handleDownload(record.name)}
          >
            Download
          </Button>
          <Button
            type="default"
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleEditDocument(record)}
          >
            Edit
          </Button>
          <Button
            danger
            size="small"
            icon={<DeleteOutlined />}
            onClick={() => handleDeleteDocument(record.id)}
          >
            Delete
          </Button>
        </Space>
      ),
      width: 220,
    },
  ];

  return (
    <ProtectedRoute requiredRole="manager">
      <MainLayout>
        <div style={{ padding: '24px' }}>
        <Card
          title={
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2>Documents</h2>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={handleAddDocument}
              >
                Upload Document
              </Button>
            </div>
          }
        >
          {loading ? (
            <Spin />
          ) : documents.length === 0 ? (
            <Empty description="No documents" />
          ) : (
            <Table
              columns={columns}
              dataSource={documents}
              rowKey="id"
              pagination={{
                pageSize: 10,
                showSizeChanger: true,
                showTotal: (total) => `Total: ${total} documents`,
              }}
            />
          )}
        </Card>

        <Modal
          title={editingDoc ? 'Edit Document' : 'Upload Document'}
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
              label="Document Name"
              name="name"
              rules={[{ required: true, message: 'Please enter document name' }]}
            >
              <Input placeholder="e.g., Q1 Report.pdf" />
            </Form.Item>

            <Form.Item
              label="Type"
              name="type"
              rules={[{ required: true, message: 'Please select type' }]}
            >
              <Select
                options={[
                  { label: 'PDF', value: 'pdf' },
                  { label: 'Word Document', value: 'doc' },
                  { label: 'Excel Sheet', value: 'xlsx' },
                  { label: 'Image', value: 'image' },
                  { label: 'Other', value: 'other' },
                ]}
              />
            </Form.Item>

            <Form.Item
              label="Category"
              name="category"
              rules={[{ required: true, message: 'Please select category' }]}
            >
              <Select
                options={[
                  { label: 'Finance', value: 'Finance' },
                  { label: 'HR', value: 'HR' },
                  { label: 'Sales', value: 'Sales' },
                  { label: 'Marketing', value: 'Marketing' },
                  { label: 'Operations', value: 'Operations' },
                  { label: 'General', value: 'General' },
                ]}
              />
            </Form.Item>

            <Form.Item
              label="File Size"
              name="size"
              rules={[{ required: true, message: 'Please enter file size' }]}
            >
              <Input placeholder="e.g., 2.4 MB" />
            </Form.Item>
          </Form>
        </Modal>
      </div>
      </MainLayout>
    </ProtectedRoute>
  );
}
