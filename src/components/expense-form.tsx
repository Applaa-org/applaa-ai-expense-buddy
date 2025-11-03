import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { categories } from "@/data/expenses";
import { showSuccess } from "@/utils/toast";
import { Plus, Upload } from "lucide-react";

interface ExpenseFormProps {
  onAddExpense: (expense: any) => void;
}

const ExpenseForm = ({ onAddExpense }: ExpenseFormProps) => {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [note, setNote] = useState("");
  const [merchant, setMerchant] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !category) return;

    const expense = {
      id: Date.now().toString(),
      amount: parseFloat(amount),
      category,
      date,
      note: note || `Bought ${categories.find(c => c.id === category)?.name.toLowerCase()} for $${amount}`,
      merchant: merchant || "Unknown"
    };

    onAddExpense(expense);
    showSuccess("Expense added successfully! 🎉");
    
    // Reset form
    setAmount("");
    setCategory("");
    setNote("");
    setMerchant("");
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-yellow-50 to-pink-50 border-4 border-dashed border-yellow-300 rounded-3xl shadow-lg">
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-purple-700 flex items-center gap-2">
          <span className="text-3xl">📝</span>
          Add New Expense
        </h2>
        <p className="text-gray-600 mt-1">Track your spending with AI-powered insights</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="amount" className="text-purple-700 font-semibold">Amount *</Label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="border-2 border-dashed border-purple-300 rounded-2xl focus:border-purple-500"
              required
            />
          </div>
          
          <div>
            <Label htmlFor="category" className="text-purple-700 font-semibold">Category *</Label>
            <Select value={category} onValueChange={setCategory} required>
              <SelectTrigger className="border-2 border-dashed border-purple-300 rounded-2xl">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.id}>
                    <span className="flex items-center gap-2">
                      <span>{cat.icon}</span>
                      {cat.name}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="date" className="text-purple-700 font-semibold">Date</Label>
            <Input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="border-2 border-dashed border-purple-300 rounded-2xl focus:border-purple-500"
            />
          </div>
          
          <div>
            <Label htmlFor="merchant" className="text-purple-700 font-semibold">Merchant</Label>
            <Input
              id="merchant"
              type="text"
              placeholder="e.g., Starbucks, Walmart"
              value={merchant}
              onChange={(e) => setMerchant(e.target.value)}
              className="border-2 border-dashed border-purple-300 rounded-2xl focus:border-purple-500"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="note" className="text-purple-700 font-semibold">Note</Label>
          <Textarea
            id="note"
            placeholder="Bought coffee for $4 at Starbucks..."
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="border-2 border-dashed border-purple-300 rounded-2xl focus:border-purple-500 min-h-[80px]"
          />
        </div>

        <div className="flex gap-4">
          <Button 
            type="submit"
            className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-2xl border-2 border-dashed border-purple-400 font-bold py-3"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add Expense
          </Button>
          
          <Button 
            type="button"
            variant="outline"
            className="px-6 border-2 border-dashed border-gray-400 rounded-2xl hover:bg-gray-50"
          >
            <Upload className="w-5 h-5 mr-2" />
            Receipt
          </Button>
        </div>
      </form>
    </Card>
  );
};

export default ExpenseForm;