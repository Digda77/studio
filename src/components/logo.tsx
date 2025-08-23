import { Leaf, Scan } from 'lucide-react';

const Logo = ({ className }: { className?: string }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
        <div className="bg-primary p-2 rounded-lg">
            <svg
                className="text-primary-foreground"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M5 2H19C20.1046 2 21 2.89543 21 4V20C21 21.1046 20.1046 22 19 22H5C3.89543 22 3 21.1046 3 20V4C3 2.89543 3.89543 2 5 2ZM8.63636 10.2727H7V8.63636H17V10.2727H15.3636V15.7273H13.7273V12.7727L10.2727 15.7273H8.63636V10.2727ZM8 5C8 4.44772 8.44772 4 9 4H15C15.5523 4 16 4.44772 16 5V7H8V5Z"
                    fill="currentColor"
                />
            </svg>
        </div>
      <span className="font-headline text-2xl font-bold text-primary">Nutrify</span>
    </div>
  );
};

export default Logo;
