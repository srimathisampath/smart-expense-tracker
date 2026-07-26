import { CATEGORIES } from '../data/mockData.js';

export const CATEGORY_KEYWORDS = {
  'Junk Food': ['chips', 'cola', 'soda', 'candy', 'snack', 'junk', 'chocolate'],
  'Outside Food': ['restaurant', 'dinner', 'lunch', 'cafe', 'swiggy', 'zomato', 'hotel', 'breakfast'],
  'Groceries': ['grocery', 'groceries', 'supermarket', 'vegetables', 'milk', 'bigbasket'],
  'Transport': ['bus', 'cab', 'uber', 'ola', 'metro', 'fuel', 'petrol', 'train', 'auto'],
  'Education': ['course', 'book', 'tuition', 'fees', 'class', 'udemy', 'exam'],
  'Movies': ['movie', 'cinema', 'ticket', 'pvr'],
  'Subscriptions': ['netflix', 'spotify', 'prime', 'subscription', 'hotstar'],
  'Shopping': ['amazon', 'flipkart', 'myntra', 'clothes', 'shoes', 'shopping'],
  'Bills': ['electricity', 'recharge', 'wifi', 'bill', 'rent', 'internet'],
  'Gaming': ['game', 'in-game', 'steam', 'playstation'],
  'Health': ['pharmacy', 'medicine', 'doctor', 'hospital', 'gym', 'vitamins'],
  'Travel': ['flight', 'hotel stay', 'trip', 'vacation', 'airbnb'],
  'Gifts': ['gift', 'present', 'birthday'],
  'Other': []
};

export function autoCategory(text) {
  const t = text.toLowerCase();
  for (const cat of CATEGORIES) {
    const keywords = CATEGORY_KEYWORDS[cat] || [];
    if (keywords.some((k) => t.includes(k))) return cat;
  }
  return 'Other';
}

export function extractAmount(text) {
  const m = text.match(/(\d+(\.\d{1,2})?)/);
  return m ? Number(m[1]) : null;
}