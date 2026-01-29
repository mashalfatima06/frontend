/**
 * Mock Data Service
 * Provides realistic demo data for development and testing
 */

import { UserRole } from './rbac';

export const mockUser = {
  id: '1',
  email: 'demo@example.com',
  name: 'John Anderson',
  role: 'manager' as UserRole,
};

// Mock users for different roles
export const mockUsers: Record<string, any> = {
  'manager@example.com': {
    id: '1',
    email: 'manager@example.com',
    name: 'Alice Manager',
    role: 'manager' as UserRole,
  },
  'lead@example.com': {
    id: '2',
    email: 'lead@example.com',
    name: 'Bob Lead',
    role: 'team-lead' as UserRole,
  },
  'member@example.com': {
    id: '3',
    email: 'member@example.com',
    name: 'Carol Member',
    role: 'team-member' as UserRole,
  },
  'demo@example.com': {
    id: '1',
    email: 'demo@example.com',
    name: 'John Anderson',
    role: 'manager' as UserRole,
  },
};

// Mock customers data - used to calculate dynamic dashboard statistics
export const mockCustomersData = [
  {
    id: '1',
    name: 'Acme Corporation',
    company: 'ACME Inc.',
    email: 'contact@acme.com',
    phone: '+1 (555) 123-4567',
    city: 'New York',
    country: 'USA',
    status: 'active' as const,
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
    status: 'active' as const,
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
    status: 'active' as const,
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
    status: 'prospect' as const,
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
    status: 'inactive' as const,
    totalOrders: 5,
    lastContact: '2024-10-15',
  },
];

/**
 * Calculate total orders from mock customers data
 */
export function calculateTotalOrders(): number {
  return mockCustomersData.reduce((sum, customer) => sum + customer.totalOrders, 0);
}

/**
 * Calculate active customers from mock customers data
 */
export function countActiveCustomers(): number {
  return mockCustomersData.filter(customer => customer.status === 'active').length;
}

/**
 * Generate dynamic dashboard summary based on customer data
 */
export function getDashboardSummary() {
  const totalOrders = calculateTotalOrders();
  const activeCustomers = countActiveCustomers();

  return {
    totalRevenue: 125000,
    totalOrders,
    activeCustomers,
    conversionRate: 12.5,
    growth: {
      revenue: 5.2,
      orders: 3.1,
      customers: 2.8,
    },
  };
}

export const mockDashboardSummary = getDashboardSummary();

export const mockSalesChart = [
  { month: 'January', sales: 150, revenue: 15000 },
  { month: 'February', sales: 180, revenue: 18500 },
  { month: 'March', sales: 165, revenue: 16800 },
  { month: 'April', sales: 210, revenue: 21200 },
  { month: 'May', sales: 195, revenue: 19500 },
  { month: 'June', sales: 240, revenue: 24000 },
  { month: 'July', sales: 225, revenue: 22500 },
  { month: 'August', sales: 260, revenue: 26000 },
  { month: 'September', sales: 275, revenue: 27500 },
  { month: 'October', sales: 290, revenue: 29000 },
  { month: 'November', sales: 310, revenue: 31000 },
  { month: 'December', sales: 330, revenue: 33000 },
];

export const mockTransactions = [
  {
    id: '1',
    date: new Date(2026, 0, 28).toISOString(),
    description: 'Product Sales - Order #5001',
    amount: 2500,
    status: 'completed' as const,
    type: 'income' as const,
  },
  {
    id: '2',
    date: new Date(2026, 0, 27).toISOString(),
    description: 'Office Supplies Purchase',
    amount: 450,
    status: 'completed' as const,
    type: 'expense' as const,
  },
  {
    id: '3',
    date: new Date(2026, 0, 27).toISOString(),
    description: 'Customer Refund - Order #4998',
    amount: 1200,
    status: 'completed' as const,
    type: 'expense' as const,
  },
  {
    id: '4',
    date: new Date(2026, 0, 26).toISOString(),
    description: 'Product Sales - Order #4997',
    amount: 3100,
    status: 'completed' as const,
    type: 'income' as const,
  },
  {
    id: '5',
    date: new Date(2026, 0, 26).toISOString(),
    description: 'Monthly Payroll',
    amount: 15000,
    status: 'pending' as const,
    type: 'expense' as const,
  },
  {
    id: '6',
    date: new Date(2026, 0, 25).toISOString(),
    description: 'Service Revenue',
    amount: 5000,
    status: 'completed' as const,
    type: 'income' as const,
  },
  {
    id: '7',
    date: new Date(2026, 0, 25).toISOString(),
    description: 'Equipment Maintenance',
    amount: 800,
    status: 'completed' as const,
    type: 'expense' as const,
  },
  {
    id: '8',
    date: new Date(2026, 0, 24).toISOString(),
    description: 'Product Sales - Order #4995',
    amount: 2800,
    status: 'completed' as const,
    type: 'income' as const,
  },
  {
    id: '9',
    date: new Date(2026, 0, 24).toISOString(),
    description: 'Inventory Purchase',
    amount: 5500,
    status: 'failed' as const,
    type: 'expense' as const,
  },
  {
    id: '10',
    date: new Date(2026, 0, 23).toISOString(),
    description: 'Client Invoice Payment',
    amount: 4200,
    status: 'completed' as const,
    type: 'income' as const,
  },
];
