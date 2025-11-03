import { cn } from "@/lib/utils";

export const DoodleCoffee = ({ className }: { className?: string }) => (
  <svg className={cn("w-8 h-8", className)} viewBox="0 0 100 100" fill="none">
    <path d="M20 60 Q30 50 40 60 T60 60" stroke="#8B4513" strokeWidth="3" fill="none" strokeLinecap="round"/>
    <ellipse cx="50" cy="60" rx="30" ry="15" stroke="#8B4513" strokeWidth="3" fill="#D2691E"/>
    <path d="M80 60 L85 55 L90 60 L85 65 Z" stroke="#8B4513" strokeWidth="2" fill="#D2691E"/>
    <path d="M35 45 Q40 40 45 45" stroke="#8B4513" strokeWidth="2" fill="none"/>
    <circle cx="45" cy="50" r="3" fill="#FFF" opacity="0.7"/>
  </svg>
);

export const DoodleChart = ({ className }: { className?: string }) => (
  <svg className={cn("w-8 h-8", className)} viewBox="0 0 100 100" fill="none">
    <path d="M10 80 L10 90 L90 90" stroke="#4A90E2" strokeWidth="3" fill="none" strokeLinecap="round"/>
    <rect x="20" y="60" width="15" height="30" fill="#FF6B6B" stroke="#FF4444" strokeWidth="2"/>
    <rect x="42" y="40" width="15" height="50" fill="#4ECDC4" stroke="#26A69A" strokeWidth="2"/>
    <rect x="64" y="20" width="15" height="70" fill="#FFE66D" stroke="#FFC107" strokeWidth="2"/>
    <circle cx="27" cy="55" r="3" fill="#FF4444"/>
    <circle cx="49" cy="35" r="3" fill="#26A69A"/>
    <circle cx="71" cy="15" r="3" fill="#FFC107"/>
  </svg>
);

export const DoodleWallet = ({ className }: { className?: string }) => (
  <svg className={cn("w-8 h-8", className)} viewBox="0 0 100 100" fill="none">
    <path d="M20 30 Q20 20 30 20 L70 20 Q80 20 80 30 L80 70 Q80 80 70 80 L30 80 Q20 80 20 70 Z" stroke="#2E7D32" strokeWidth="3" fill="#81C784"/>
    <path d="M60 40 L60 60" stroke="#2E7D32" strokeWidth="2"/>
    <circle cx="70" cy="50" r="8" stroke="#2E7D32" strokeWidth="2" fill="none"/>
    <path d="M30 35 Q35 30 40 35" stroke="#2E7D32" strokeWidth="2" fill="none"/>
  </svg>
);

export const DoodleRobot = ({ className }: { className?: string }) => (
  <svg className={cn("w-12 h-12", className)} viewBox="0 0 100 100" fill="none">
    <rect x="30" y="30" width="40" height="50" rx="10" stroke="#9C27B0" strokeWidth="3" fill="#E1BEE7"/>
    <circle cx="40" cy="45" r="5" fill="#2196F3"/>
    <circle cx="60" cy="45" r="5" fill="#2196F3"/>
    <path d="M35 60 Q50 65 65 60" stroke="#9C27B0" strokeWidth="2" fill="none"/>
    <rect x="25" y="20" width="50" height="15" rx="7" stroke="#9C27B0" strokeWidth="3" fill="#CE93D8"/>
    <rect x="20" y="35" width="10" height="20" rx="5" stroke="#9C27B0" strokeWidth="2" fill="#BA68C8"/>
    <rect x="70" y="35" width="10" height="20" rx="5" stroke="#9C27B0" strokeWidth="2" fill="#BA68C8"/>
    <circle cx="50" cy="50" r="2" fill="#FF5722"/>
  </svg>
);

export const DoodlePattern = ({ className }: { className?: string }) => (
  <svg className={cn("w-full h-full opacity-10", className)} viewBox="0 0 200 200" fill="none">
    <circle cx="50" cy="50" r="20" stroke="#FF6B6B" strokeWidth="2" fill="none"/>
    <circle cx="150" cy="50" r="15" stroke="#4ECDC4" strokeWidth="2" fill="none"/>
    <circle cx="100" cy="100" r="25" stroke="#FFE66D" strokeWidth="2" fill="none"/>
    <circle cx="50" cy="150" r="18" stroke="#A8E6CF" strokeWidth="2" fill="none"/>
    <circle cx="150" cy="150" r="22" stroke="#DDA0DD" strokeWidth="2" fill="none"/>
    <path d="M20 20 Q40 5 60 20 T100 20" stroke="#FF6B6B" strokeWidth="2" fill="none"/>
    <path d="M120 20 Q140 5 160 20 T180 20" stroke="#4ECDC4" strokeWidth="2" fill="none"/>
    <path d="M20 180 Q40 195 60 180 T100 180" stroke="#A8E6CF" strokeWidth="2" fill="none"/>
    <path d="M120 180 Q140 195 160 180 T180 180" stroke="#DDA0DD" strokeWidth="2" fill="none"/>
  </svg>
);