import { Leaf, Scan } from 'lucide-react';

const Logo = ({ className }: { className?: string }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
        <div className="bg-black p-1 rounded-lg">
            <svg
                width="32"
                height="32"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <g clipPath="url(#clip0_1_2)">
                    <path
                        d="M26.6667 0H5.33333C2.38781 0 0 2.38781 0 5.33333V26.6667C0 29.6122 2.38781 32 5.33333 32H26.6667C29.6122 32 32 29.6122 32 26.6667V5.33333C32 2.38781 29.6122 0 26.6667 0Z"
                        fill="black"
                    />
                    <path
                        d="M21.3333 9.33333H10.6667V6.66667H21.3333V9.33333Z"
                        fill="white"
                    />
                    <path
                        d="M22.6667 12H9.33333V25.3333H22.6667V12Z"
                        fill="white"
                    />
                    <path
                        d="M18.88 15.1133V22.6667H16.8867V17.3333L13.1133 22.6667H11.12V15.1133H13.1133V20L16.8867 15.1133H18.88Z"
                        fill="black"
                    />
                </g>
                <defs>
                    <clipPath id="clip0_1_2">
                        <rect width="32" height="32" fill="white" />
                    </clipPath>
                </defs>
            </svg>
        </div>
      <span className="font-headline text-2xl font-bold text-primary">Nutrify</span>
    </div>
  );
};

export default Logo;
