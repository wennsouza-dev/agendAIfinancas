export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  date: string;
  status: 'completed' | 'pending';
}

export interface SummaryCardProps {
  title: string;
  amount: number;
  type: 'neutral' | 'positive' | 'negative';
  icon: React.ElementType;
}