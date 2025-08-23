import { Leaf, Scan } from 'lucide-react';

const Logo = ({ className }: { className?: string }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
        <div className="bg-primary p-2 rounded-lg">
            <Leaf className="text-primary-foreground" size={24} />
        </div>
      <span className="font-headline text-2xl font-bold text-primary">SuppScan</span>
    </div>
  );
};

export default Logo;
