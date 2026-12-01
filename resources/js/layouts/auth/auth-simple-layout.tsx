
import AppLogoIcon from '@/components/app-logo-icon';
import { Link } from '@inertiajs/react';

interface AuthLayoutProps {
    children: React.ReactNode;
    name?: string;
    title?: string;
    description?: string;
}

const printingPattern = `
<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220" viewBox="0 0 220 220" fill="none">
  <g stroke="#D6AD60" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity=".42">
    <!-- Printer -->
    <rect x="22" y="32" width="48" height="29" rx="5"/>
    <path d="M30 32V21H62V32M31 61V72H61V61M34 69H58M36 42H56M36 49H53"/>
    <circle cx="61" cy="43" r="2"/>

    <!-- Paper stack -->
    <path d="M139 34L177 34L177 65L139 65Z"/>
    <path d="M143 29H181V60M147 24H185V55"/>
    <path d="M145 43H170M145 49H170"/>

    <!-- Paper sheet -->
    <path d="M27 132H61L72 143V177H27Z"/>
    <path d="M61 132V143H72M35 151H62M35 159H62M35 167H55"/>

    <!-- Ink cartridge -->
    <rect x="139" y="137" width="43" height="23" rx="4"/>
    <path d="M148 137V132H173V137M149 160V165H172V160"/>
    <path d="M151 147H170"/>
    <circle cx="176" cy="148" r="1.5"/>

    <!-- Paper roll -->
    <circle cx="107" cy="93" r="15"/>
    <circle cx="107" cy="93" r="5"/>
    <path d="M107 78H123V93"/>

    <!-- Registration marks -->
    <path d="M92 29V39M87 34H97M199 105V115M194 110H204"/>
    <circle cx="105" cy="183" r="2"/>
    <circle cx="194" cy="185" r="2"/>
  </g>
</svg>
`;

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div
            className="relative flex min-h-svh flex-col items-center justify-center gap-6 overflow-hidden bg-[#101827] p-6 text-[#F8F6F1] md:p-10"
            style={{
                backgroundImage: `
                    linear-gradient(
                        rgba(16, 24, 39, 0.88),
                        rgba(16, 24, 39, 0.92)
                    ),
                    url("data:image/svg+xml,${encodeURIComponent(printingPattern)}")
                `,
                backgroundRepeat: 'repeat',
                backgroundSize: 'auto, 220px 220px',
            }}
        >
            {/* Decorative gold background glow */}
            <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-[#D6AD60]/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-[#D6AD60]/10 blur-3xl" />

            {/* Original Laravel authentication layout */}
            <div className="relative z-10 w-full max-w-sm">
                <div className="flex flex-col gap-8">
                    {/* Laravel logo and page heading */}
                    <div className="flex flex-col items-center gap-4">
                        <Link
                            href={route('home')}
                            className="flex flex-col items-center gap-2 font-medium"
                        >
                            <div className="mb-1 flex h-12 w-12 items-center justify-center rounded-xl border border-[#D6AD60]/50 bg-[#1D293B] shadow-lg shadow-black/20">
                                <AppLogoIcon className="size-9 fill-current text-[#D6AD60]" />
                            </div>

                            <span className="sr-only">{title}</span>
                        </Link>

                        <div className="space-y-2 text-center">
                            <h1 className="text-xl font-semibold tracking-wide text-[#F8F6F1]">
                                {title}
                            </h1>

                            <p className="text-center text-sm text-[#C5C8D0]">
                                {description}
                            </p>
                        </div>
                    </div>

                    {/* Existing Laravel login/register form */}
                    <div className="rounded-xl border border-[#D6AD60]/20 bg-[#1D293B]/95 p-6 shadow-2xl shadow-black/30 backdrop-blur-sm">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
