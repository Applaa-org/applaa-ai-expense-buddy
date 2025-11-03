import { useState } from "react";
import Header from "@/components/header";
import ExpenseForm from "@/components/expense-form";
import ExpenseList from "@/components/expense-list";
import Analytics from "@/components/analytics";
import { MadeWithApplaa } from "@/components/made-with-applaa";
import { mockExpenses, Expense } from "../../src/data/expenses";
import { DoodleCoffee, DoodlePattern } from "@/components/doodle-icons";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const Index = () => {
  const [expenses, setExpenses] = useState<Expense[]>(mockExpenses);
  const [showAnalytics, setShowAnalytics] = useState(false);

  const handleAddExpense = (expense: Expense) => {
    setExpenses([expense, ...expenses]);
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses(expenses.filter(expense => expense.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-pink-50 to-purple-50">
      <div className="relative overflow-hidden">
        <DoodlePattern className="absolute inset-0" />
        
        <Header />
        
        {/* Hero Section */}
        <section className="relative py-20 px-4 text-center">
          <div className="container mx-auto max-w-4xl">
            <div className="mb-6">
              <DoodleCoffee className="w-20 h-20 mx-auto mb-6" />
              <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
                Track Your Expenses, Stay Stress-Free ✨
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                AI-powered expense tracking with a fun, doodle-art interface that makes budgeting enjoyable!
              </p>
              <div className="flex gap-4 justify-center">
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-3xl border-4 border-dashed border-purple-400 font-bold px-8 py-6 text-lg"
                  onClick={() => document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Start Tracking
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  className="rounded-3xl border-4 border-dashed border-purple-400 font-bold px-8 py-6 text-lg"
                  onClick={() => setShowAnalytics(!showAnalytics)}
                >
                  View Analytics
                </Button>
              </div>
            </div>
          </div>
        </section>
        
        {/* Dashboard Section */}
        <section id="dashboard" className="relative py-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <ExpenseForm onAddExpense={handleAddExpense} />
              </div>
              
              <div>
                {showAnalytics ? (
                  <Analytics expenses={expenses} />
                ) : (
                  <ExpenseList expenses={expenses} onDeleteExpense={handleDeleteExpense} />
                )}
              </div>
            </div>
          </div>
        </section>
        
        {/* About Section */}
        <section className="relative py-16 px-4 bg-white/50 backdrop-blur-sm">
          <div className="container mx-auto max-w-4xl text-center">
            <Card className="p-8 bg-gradient-to-br from-blue-50 to-purple-50 border-4 border-dashed border-blue-300 rounded-3xl shadow-lg">
              <h2 className="text-3xl font-bold text-purple-700 mb-4">
                About AI Expense Buddy 🤖
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                AI Expense Buddy uses artificial intelligence to help you understand your spending, 
                save money, and manage your finances effortlessly. Our friendly doodle-art interface 
                makes expense tracking fun and engaging, turning boring spreadsheets into an 
                enjoyable experience!
              </p>
            </Card>
          </div>
        </section>
        
        <footer className="relative py-8 text-center text-gray-600">
          <MadeWithApplaa />
          <p className="mt-4">© 2025 AI Expense Buddy | Making finance fun! 🚀</p>
        </footer>
      </div>
    </div>
  );
};

export default Index;