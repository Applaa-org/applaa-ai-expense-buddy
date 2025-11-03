import { Expense, categories } from "@/data/expenses";
import { Card } from "@/components/ui/card";
import { DoodleChart } from "@/components/doodle-icons";
import { cn } from "@/lib/utils";

interface AnalyticsProps {
  expenses: Expense[];
}

const Analytics = ({ expenses }: AnalyticsProps) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  // Calculate totals by category
  const categoryTotals = expenses.reduce((acc: Record<string, number>, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {} as Record<string, number>);

  const totalSpent = Object.values(categoryTotals).reduce((sum: number, amount: number) => sum + amount, 0);

  // Sort categories by amount spent
  const sortedCategories = Object.entries(categoryTotals)
    .sort(([, a], [, b]) => (b as number) - (a as number))
    .slice(0, 5);

  const getSpendingInsight = () => {
    if (totalSpent === 0) return "Add some expenses to see your spending insights! 🌟";
    if (totalSpent > 1000) return "You've spent quite a bit this month. Consider reviewing your budget! 💡";
    return "Great job keeping your expenses under control! 🎉";
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold text-purple-700 flex items-center justify-center gap-3">
          <DoodleChart className="w-10 h-10" />
          Spending Analytics
        </h2>
        <p className="text-gray-600 mt-2">AI-powered insights into your spending habits</p>
      </div>

      <Card className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 border-4 border-dashed border-blue-300 rounded-3xl shadow-lg">
        <div className="text-center mb-6">
          <div className="text-5xl font-bold text-purple-700 mb-2">
            {formatCurrency(totalSpent)}
          </div>
          <div className="text-gray-600">Total Spent This Month</div>
          <div className="text-sm text-purple-600 mt-2">{getSpendingInsight()}</div>
        </div>

        {sortedCategories.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-gray-800">Top Spending Categories</h3>
            {sortedCategories.map(([category, amount], index) => {
              const percentage = totalSpent > 0 ? ((amount as number) / (totalSpent as number)) * 100 : 0;
              return (
                <div key={category} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-700 capitalize">{category}</span>
                    <span className="font-semibold text-gray-800">{formatCurrency(amount as number)}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 border-2 border-dashed border-gray-300">
                    <div 
                      className={cn(
                        "h-3 rounded-full border-2 border-dashed",
                        index === 0 ? "bg-gradient-to-r from-red-400 to-pink-400 border-red-500" :
                        index === 1 ? "bg-gradient-to-r from-orange-400 to-yellow-400 border-orange-500" :
                        index === 2 ? "bg-gradient-to-r from-green-400 to-blue-400 border-green-500" :
                        "bg-gradient-to-r from-purple-400 to-indigo-400 border-purple-500"
                      )}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <div className="text-right text-sm text-gray-600">
                    {percentage.toFixed(1)}% of total
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>

      <Card className="p-6 bg-gradient-to-br from-green-50 to-yellow-50 border-4 border-dashed border-green-300 rounded-3xl shadow-lg">
        <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <span className="text-2xl">🤖</span>
          AI Insights
        </h3>
        <div className="space-y-3">
          <div className="p-4 bg-white/70 rounded-2xl border-2 border-dashed border-blue-300">
            <div className="text-sm text-gray-700">
              💡 <strong>Pro tip:</strong> You've spent most on {sortedCategories[0]?.[0] || 'shopping'} this month. 
              Consider setting a budget limit to stay on track!
            </div>
          </div>
          <div className="p-4 bg-white/70 rounded-2xl border-2 border-dashed border-green-300">
            <div className="text-sm text-gray-700">
              📈 <strong>Trend:</strong> Your spending is {(totalSpent as number) > 500 ? 'above' : 'within'} typical monthly patterns.
              Keep it up with mindful spending!
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Analytics;