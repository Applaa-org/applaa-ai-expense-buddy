export interface Expense {
  id: string;
  amount: number;
  category: string;
  date: string;
  note: string;
  merchant?: string;
  isRecurring?: boolean;
}

export const categories = [
  { id: 'food', name: 'Food & Dining', icon: '🍕', color: 'bg-orange-200', budget: 500 },
  { id: 'transport', name: 'Transportation', icon: '🚗', color: 'bg-blue-200', budget: 300 },
  { id: 'shopping', name: 'Shopping', icon: '🛍️', color: 'bg-pink-200', budget: 400 },
  { id: 'entertainment', name: 'Entertainment', icon: '🎬', color: 'bg-purple-200', budget: 200 },
  { id: 'utilities', name: 'Utilities', icon: '💡', color: 'bg-yellow-200', budget: 250 },
  { id: 'health', name: 'Health & Fitness', icon: '💪', color: 'bg-green-200', budget: 150 },
  { id: 'travel', name: 'Travel', icon: '✈️', color: 'bg-cyan-200', budget: 600 },
  { id: 'other', name: 'Other', icon: '📦', color: 'bg-gray-200', budget: 300 },
];

export const mockExpenses: Expense[] = [
  {
    id: '1',
    amount: 4.50,
    category: 'food',
    date: '2024-01-15',
    note: 'Coffee at Starbucks',
    merchant: 'Starbucks'
  },
  {
    id: '2',
    amount: 45.00,
    category: 'food',
    date: '2024-01-14',
    note: 'Dinner with friends',
    merchant: 'Local Restaurant'
  },
  {
    id: '3',
    amount: 25.00,
    category: 'transport',
    date: '2024-01-14',
    note: 'Gas refill',
    merchant: 'Shell Gas Station'
  },
  {
    id: '4',
    amount: 89.99,
    category: 'shopping',
    date: '2024-01-13',
    note: 'New headphones',
    merchant: 'Best Buy'
  },
  {
    id: '5',
    amount: 12.00,
    category: 'entertainment',
    date: '2024-01-13',
    note: 'Movie ticket',
    merchant: 'AMC Theaters'
  },
  {
    id: '6',
    amount: 150.00,
    category: 'utilities',
    date: '2024-01-12',
    note: 'Electricity bill',
    merchant: 'City Electric',
    isRecurring: true
  },
  {
    id: '7',
    amount: 35.00,
    category: 'health',
    date: '2024-01-11',
    note: 'Gym membership',
    merchant: 'FitZone Gym',
    isRecurring: true
  },
  {
    id: '8',
    amount: 18.50,
    category: 'food',
    date: '2024-01-11',
    note: 'Lunch at work',
    merchant: 'Subway'
  }
];

export const aiInsights = [
  "You spent 30% more on Food this week than last week. Try cooking at home to save money! 🍳",
  "Your Transportation costs are 15% below average this month. Great job! 🎉",
  "Consider setting a budget for Shopping - you've spent $289.99 this month already. 🛍️",
  "You have 2 recurring expenses due this week. Don't forget to budget for them! 📅"
];