import { ReactNode } from 'react';

interface ResponsiveContainerProps {
  children: ReactNode;
}

export function ResponsiveContainer({ children }: ResponsiveContainerProps) {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Full-width desktop experience */}
      <div className="w-full h-screen relative">
        {children}
      </div>
    </div>
  );
}
