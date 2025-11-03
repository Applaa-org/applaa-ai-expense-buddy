import { Button } from "@/components/ui/button";
import { DoodleRobot } from "@/components/doodle-icons";
import { cn } from "@/lib/utils";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl shadow-lg border-b-4 border-dashed border-pink-300">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-yellow-300 to-pink-300 rounded-full flex items-center justify-center border-4 border-dashed border-purple-400">
              <DoodleRobot className="w-8 h-8" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              AI Expense Buddy
            </h1>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <Button 
              variant="ghost" 
              className="text-purple-600 hover:text-purple-800 hover:bg-purple-100 rounded-full border-2 border-dashed border-purple-300"
            >
              Dashboard
            </Button>
            <Button 
              variant="ghost" 
              className="text-pink-600 hover:text-pink-800 hover:bg-pink-100 rounded-full border-2 border-dashed border-pink-300"
            >
              Analytics
            </Button>
            <Button 
              variant="ghost" 
              className="text-blue-600 hover:text-blue-800 hover:bg-blue-100 rounded-full border-2 border-dashed border-blue-300"
            >
              Settings
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;