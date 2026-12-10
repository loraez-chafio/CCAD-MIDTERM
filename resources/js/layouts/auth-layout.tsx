import { Link } from '@inertiajs/react';
import { Printer } from 'lucide-react';

interface AuthLayoutProps {
    children: React.ReactNode;
    name?: string;
    title?: string;
    description?: string;
}

const printingPattern = `
<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220" viewBox="0 0 220 220" fill="none">
  <g stroke="#D6AD60" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity=".42">
    <rect x="22" y="32" width="48" height="29" rx="5"/>
    <path d="M30 32V21H62V32M31 61V72H61V61M34 69H58M36 42H56M36 49H53"/>
    <circle cx="61" cy="43" r="2"/>
    <path d="M139 34L177 34L177 65L139 65Z"/>
    <path d="M143 29H181V60M147 24H185V55"/>
    <path d="M145 43H170M145 49H170"/>
    <path d="M27 132H61L72 143V177H27Z"/>
    <path d="M61 132V143H72M35 151H62M35 159H62M35 167H55"/>
    <rect x="139" y="137" width="43" height="23" rx="4"/>
    <path d="M148 137V132H173V137M149 160V165H172V160"/>
    <path d="M151 147H170"/>
    <circle cx="176" cy="148" r="1.5"/>
    <circle cx="107" cy="93" r="15"/>
    <circle cx="107" cy="93" r="5"/>
    <path d="M107 78H123V93"/>
    <path d="M92 29V39M87 34H97M199 105V115M194 110H204"/>
    <circle cx="105" cy="183" r="2"/>
    <circle cx="194" cy="185" r="2"/>
  </g>
</svg>
`;

export default function AuthLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div
            className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-[#101827] px-6 py-12 text-[#F8F6F1] md:px-10"
            style={{
                backgroundImage: `
                    linear-gradient(
                        rgba(16, 24, 39, 0.88),
                        rgba(16, 24, 39, 0.94)
                    ),
                    url("data:image/svg+xml,${encodeURIComponent(printingPattern)}")
                `,
                backgroundRepeat: 'repeat',
                backgroundSize: 'auto, 220px 220px',
            }}
        >
            <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-[#D6AD60]/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-[#D6AD60]/10 blur-3xl" />

            <div className="relative z-10 w-full max-w-md">
                <div className="mb-8 flex flex-col items-center text-center">
                    <Link
                        href={route('home')}
                        className="mb-5 flex flex-col items-center gap-3"
                    >
                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D6AD60]/40 bg-[#1D293B] shadow-xl shadow-black/20">
                            <Printer className="h-9 w-9 text-[#D6AD60]" />
                        </div>

                        <div>
                            <p className="text-sm font-bold tracking-[0.16em] text-white">
                                PRINTING PRESS
                            </p>
                            <p className="mt-1 text-[10px] tracking-[0.25em] text-[#D6AD60]">
                                JOB ORDER BILLING SYSTEM
                            </p>
                        </div>
                    </Link>

                    <div className="mt-3 space-y-2">
                        <h1 className="text-2xl font-bold tracking-tight text-white">
                            {title}
                        </h1>

                        <p className="text-sm leading-6 text-gray-400">
                            {description}
                        </p>
                    </div>
                </div>

                <div className="rounded-2xl border border-[#D6AD60]/20 bg-[#1D293B]/95 p-6 shadow-2xl shadow-black/30 backdrop-blur-sm sm:p-8">
                    {children}
                </div>

                <p className="mt-6 text-center text-xs text-gray-500">
                    Commercial Printing Press Job Order Billing System
                </p>
            </div>
        </div>
    );
}
