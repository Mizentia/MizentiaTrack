import { TRANSACTION_TYPES } from '../../../core/constants/transactionTypes.js';
import { createMetaFields } from '../../../core/utils/idGenerator.js';

export const DEFAULT_CATEGORIES = [
  { id: 'cat_salary', nameBn: 'বেতন ও আয়', nameEn: 'Salary & Income', type: TRANSACTION_TYPES.DEPOSIT, icon: '💼', color: '#10b981', monthlyBudget: null, isSystem: true },
  { id: 'cat_business', nameBn: 'ব্যবসা ও ফ্রিল্যান্স', nameEn: 'Business & Freelance', type: TRANSACTION_TYPES.DEPOSIT, icon: '🚀', color: '#3b82f6', monthlyBudget: null, isSystem: true },
  { id: 'cat_food', nameBn: 'খাবার ও বাজার', nameEn: 'Food & Groceries', type: TRANSACTION_TYPES.EXPENSE, icon: '🛒', color: '#f59e0b', monthlyBudget: 1500000, isSystem: true },
  { id: 'cat_utilities', nameBn: 'বিল ও ইউটিলিটি', nameEn: 'Bills & Utilities', type: TRANSACTION_TYPES.EXPENSE, icon: '⚡', color: '#6366f1', monthlyBudget: 800000, isSystem: true },
  { id: 'cat_transport', nameBn: 'যাতায়াত', nameEn: 'Transport', type: TRANSACTION_TYPES.EXPENSE, icon: '🚌', color: '#0ea5e9', monthlyBudget: 500000, isSystem: true },
  { id: 'cat_health', nameBn: 'চিকিৎসা', nameEn: 'Healthcare', type: TRANSACTION_TYPES.EXPENSE, icon: '🏥', color: '#ef4444', monthlyBudget: 500000, isSystem: true },
  { id: 'cat_shopping', nameBn: 'কেনাকাটা', nameEn: 'Shopping', type: TRANSACTION_TYPES.EXPENSE, icon: '🛍️', color: '#ec4899', monthlyBudget: 600000, isSystem: true },
  { id: 'cat_misc', nameBn: 'অন্যান্য', nameEn: 'Miscellaneous', type: TRANSACTION_TYPES.EXPENSE, icon: '📌', color: '#64748b', monthlyBudget: null, isSystem: true }
];

export function buildSeedCategories() {
  return DEFAULT_CATEGORIES.map((c) => ({ ...createMetaFields('cat', c.id), ...c }));
}
