import { CategoryBudget, Transaction, InvestmentAsset, BankAccount, NotificationItem, User, DebtorRecord } from '../types/finance';

export const INITIAL_CATEGORIES: CategoryBudget[] = [
  { category: 'Alimentação', monthlyLimit: 0, color: '#f59e0b', iconName: 'Utensils' },
  { category: 'Moradia', monthlyLimit: 0, color: '#3b82f6', iconName: 'Home' },
  { category: 'Transporte', monthlyLimit: 0, color: '#10b981', iconName: 'Car' },
  { category: 'Lazer e Assinaturas', monthlyLimit: 0, color: '#ec4899', iconName: 'Film' },
  { category: 'Saúde e Cuidados', monthlyLimit: 0, color: '#ef4444', iconName: 'HeartPulse' },
  { category: 'Educação e Cursos', monthlyLimit: 0, color: '#8b5cf6', iconName: 'GraduationCap' },
  { category: 'Contas Fixas e Serviços', monthlyLimit: 0, color: '#6366f1', iconName: 'Zap' },
  { category: 'Outros Gastos', monthlyLimit: 0, color: '#64748b', iconName: 'Tag' },
];

export const INITIAL_BANKS: BankAccount[] = [
  {
    id: 'nubank',
    name: 'Nubank',
    code: '260',
    color: '#820ad1',
    connected: false,
    accountNumber: '',
    balance: 0,
    creditLimit: 0,
    currentInvoice: 0,
    lastSync: null,
  },
  {
    id: 'itau',
    name: 'Itaú Unibanco',
    code: '341',
    color: '#ec7000',
    connected: false,
    accountNumber: '',
    balance: 0,
    creditLimit: 0,
    currentInvoice: 0,
    lastSync: null,
  },
  {
    id: 'inter',
    name: 'Banco Inter',
    code: '077',
    color: '#ff7a00',
    connected: false,
    accountNumber: '',
    balance: 0,
    creditLimit: 0,
    currentInvoice: 0,
    lastSync: null,
  },
  {
    id: 'btg',
    name: 'BTG Pactual (Investimentos)',
    code: '208',
    color: '#001e3d',
    connected: false,
    accountNumber: '',
    balance: 0,
    creditLimit: 0,
    currentInvoice: 0,
    lastSync: null,
  },
  {
    id: 'bradesco',
    name: 'Bradesco',
    code: '237',
    color: '#cc092f',
    connected: false,
    accountNumber: '',
    balance: 0,
    creditLimit: 0,
    currentInvoice: 0,
    lastSync: null,
  },
  {
    id: 'santander',
    name: 'Santander Brasil',
    code: '033',
    color: '#ec0000',
    connected: false,
    accountNumber: '',
    balance: 0,
    creditLimit: 0,
    currentInvoice: 0,
    lastSync: null,
  },
  {
    id: 'bb',
    name: 'Banco do Brasil',
    code: '001',
    color: '#f8d117',
    connected: false,
    accountNumber: '',
    balance: 0,
    creditLimit: 0,
    currentInvoice: 0,
    lastSync: null,
  },
];

export const DEFAULT_USER: User | null = null;

export const INITIAL_TRANSACTIONS: Transaction[] = [];

export const INITIAL_INVESTMENTS: InvestmentAsset[] = [];

export const INITIAL_DEBTORS: DebtorRecord[] = [];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-welcome',
    title: 'Bem-vindo ao FinVance!',
    message: 'Seu sistema está pronto para você cadastrar seus lançamentos, carteira do Investidor 10 e devedores.',
    type: 'info',
    timestamp: new Date().toISOString(),
    read: false,
    actionLink: 'dashboard',
  },
];
