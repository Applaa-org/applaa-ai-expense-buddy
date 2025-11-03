import { Expense, categories } from "@/data/expenses";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2, Edit } from "lucide-react";
import { cn } from "@/lib/utils";

interface ExpenseListProps {
  expenses: Expense[];
  onDeleteExpense: (id: string) => void;
}

const ExpenseList = ({ expenses, onDeleteExpense }: ExpenseListProps) => {
  const getCategoryInfo = (categoryId: string) => {
    return categories.find(cat => cat.id === categoryId) || categories[categories.length - 1];
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-purple-700 flex items-center gap-2">
        <span className="text-3xl">📋</span>
        Recent Expenses
      </h2>
      
      {expenses.length === 0 ? (
        <Card className="p-8 text-center bg-gradient-to-br from-yellow-50 to-pink-50 border-4 border-dashed border-gray-300 rounded-3xl">
          <div className="text-6xl mb-4">🤷</div>
          <p className="text-gray-600 text-lg">No expenses yet! Add your first expense to get started.</p>
        </Card>
      ) : (
        <div className="grid gap-4">
          {expenses.map((expense) => {
            const category = getCategoryInfo(expense.category);
            return (
              <Card key={expense.id} className={cn(
                "p-4 border-4 border-dashed rounded-3xl shadow-lg transition-all hover:shadow-xl",
                category.color,
                "hover:scale-105"
              )}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "w-12 h-12 rounded-full flex items-center justify-center text-2xl border-2 border-dashed border-gray-400",
                      "bg-white/80"
                    )}>
                      {category.icon}
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-800 text-lg">{expense.note}</h3>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <span>{category.name}</span>
                        <span>•</span>
                        <span>{formatDate(expense.date)}</span>
                        {expense.merchant && (
                          <>
                            <span>•</span>
                            <span>{expense.merchant}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <span className="text-2xl font-bold text-gray-800">
                      {formatCurrency(expense.amount)}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDeleteExpense(expense.id)}
                      className="text-red-500 hover:text-red-700 hover:bg-red-100 rounded-full p-2"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ExpenseList;