import { Head, Link, usePage } from '@inertiajs/react';
import { type SharedData } from '@/types';
import {
    Printer,
    FileText,
    Calculator,
    Users,
    ArrowRight,
    CheckCircle2,
    ShieldCheck,
} from 'lucide-react';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    const features = [
        {
            icon: FileText,
            title: 'Job Order Management',
            description:
                'Create, organize, and monitor printing job orders in one convenient place.',
        },
        {
            icon: Calculator,
            title: 'Automated Billing',
            description:
                'Calculate printing costs accurately based on paper, quantity, pages, and fees.',
        },
        {
            icon: Users,
            title: 'Client Management',
            description:
                'Keep client information organized and accessible whenever you need it.',
        },
    ];

    return (
        <>
            <Head title="Commercial Printing Press System">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600,700"
                    rel="stylesheet"
                />
            </Head>

            <div className="relative min-h-screen overflow-hidden bg-[#101827] text-[#F8F6F1]">
                {/* Background decoration */}
                <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#D6AD60]/10 blur-3xl" />
                <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

                {/* Navigation */}
                <header className="relative z-10 border-b border-white/10">
                    <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
                        <Link href={route('home')} className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D6AD60]/40 bg-[#1D293B]">
                                <Printer className="h-6 w-6 text-[#D6AD60]" />
                            </div>

                            <div>
                                <p className="text-sm font-bold tracking-wide text-white">
                                    PRINTING PRESS
                                </p>
                                <p className="text-[10px] tracking-[0.2em] text-[#D6AD60]">
                                    JOB ORDER SYSTEM
                                </p>
                            </div>
                        </Link>

                        <nav className="flex items-center gap-3">
                            {auth.user ? (
                                <Link
                                    href={route('dashboard')}
                                    className="inline-flex items-center gap-2 rounded-lg bg-[#D6AD60] px-5 py-2.5 text-sm font-semibold text-[#101827] transition hover:bg-[#E5BF79]"
                                >
                                    Dashboard
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href={route('login')}
                                        className="rounded-lg px-4 py-2.5 text-sm font-medium text-gray-200 transition hover:text-[#D6AD60]"
                                    >
                                        Log in
                                    </Link>

                                    <Link
                                        href={route('register')}
                                        className="rounded-lg bg-[#D6AD60] px-5 py-2.5 text-sm font-semibold text-[#101827] transition hover:bg-[#E5BF79]"
                                    >
                                        Get Started
                                    </Link>
                                </>
                            )}
                        </nav>
                    </div>
                </header>

                {/* Hero */}
                <main className="relative z-10">
                    <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
                        <div>
                            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#D6AD60]/30 bg-[#D6AD60]/10 px-4 py-2 text-xs font-medium tracking-wide text-[#E5BF79]">
                                <span className="h-2 w-2 rounded-full bg-[#D6AD60]" />
                                PRINTING BUSINESS MANAGEMENT
                            </div>

                            <h1 className="max-w-2xl text-4xl leading-tight font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                                Manage Every Print Job
                                <span className="block text-[#D6AD60]">
                                    With Precision.
                                </span>
                            </h1>

                            <p className="mt-7 max-w-xl text-base leading-8 text-gray-300 sm:text-lg">
                                A centralized system for managing printing job
                                orders, client records, pricing specifications,
                                and billing transactions. Make your printing
                                workflow more organized and efficient.
                            </p>

                            <div className="mt-9 flex flex-wrap gap-4">
                                {auth.user ? (
                                    <Link
                                        href={route('dashboard')}
                                        className="inline-flex items-center gap-3 rounded-lg bg-[#D6AD60] px-7 py-4 text-sm font-bold text-[#101827] shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-[#E5BF79]"
                                    >
                                        Open Dashboard
                                        <ArrowRight className="h-4 w-4" />
                                    </Link>
                                ) : (
                                    <>
                                        <Link
                                            href={route('login')}
                                            className="inline-flex items-center gap-3 rounded-lg bg-[#D6AD60] px-7 py-4 text-sm font-bold text-[#101827] shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-[#E5BF79]"
                                        >
                                            Access System
                                            <ArrowRight className="h-4 w-4" />
                                        </Link>

                                        <Link
                                            href={route('register')}
                                            className="inline-flex items-center gap-3 rounded-lg border border-white/20 px-7 py-4 text-sm font-semibold text-white transition hover:border-[#D6AD60] hover:text-[#D6AD60]"
                                        >
                                            Create Account
                                        </Link>
                                    </>
                                )}
                            </div>

                            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-gray-400">
                                <span className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 text-[#D6AD60]" />
                                    Organized Job Records
                                </span>
                                <span className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 text-[#D6AD60]" />
                                    Accurate Billing
                                </span>
                            </div>
                        </div>

                        {/* Printing system visual */}
                        <div className="relative mx-auto w-full max-w-xl">
                            <div className="absolute -inset-5 rounded-3xl bg-[#D6AD60]/10 blur-2xl" />

                            <div className="relative overflow-hidden rounded-2xl border border-[#D6AD60]/20 bg-[#1D293B] p-7 shadow-2xl shadow-black/30 sm:p-10">
                                <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-6">
                                    <div>
                                        <p className="text-xs font-medium tracking-[0.2em] text-[#D6AD60]">
                                            PRINTING WORKSPACE
                                        </p>
                                        <h2 className="mt-2 text-xl font-bold text-white">
                                            Job Management
                                        </h2>
                                    </div>

                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D6AD60]/10">
                                        <Printer className="h-6 w-6 text-[#D6AD60]" />
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div className="rounded-xl border border-white/10 bg-[#101827]/70 p-5">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#D6AD60]/10">
                                                    <FileText className="h-5 w-5 text-[#D6AD60]" />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-semibold text-white">
                                                        Printing Job Orders
                                                    </p>
                                                    <p className="mt-1 text-xs text-gray-400">
                                                        Manage customer transactions
                                                    </p>
                                                </div>
                                            </div>
                                            <CheckCircle2 className="h-5 w-5 text-[#D6AD60]" />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="rounded-xl border border-white/10 bg-[#101827]/70 p-5">
                                            <Calculator className="mb-4 h-6 w-6 text-[#D6AD60]" />
                                            <p className="text-sm font-semibold text-white">
                                                Billing
                                            </p>
                                            <p className="mt-1 text-xs text-gray-400">
                                                Cost calculations
                                            </p>
                                        </div>

                                        <div className="rounded-xl border border-white/10 bg-[#101827]/70 p-5">
                                            <Users className="mb-4 h-6 w-6 text-[#D6AD60]" />
                                            <p className="text-sm font-semibold text-white">
                                                Clients
                                            </p>
                                            <p className="mt-1 text-xs text-gray-400">
                                                Customer records
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3 rounded-xl border border-[#D6AD60]/20 bg-[#D6AD60]/5 p-4">
                                        <ShieldCheck className="h-5 w-5 shrink-0 text-[#D6AD60]" />
                                        <p className="text-xs leading-5 text-gray-300">
                                            A more reliable and organized way to
                                            handle printing business operations.
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                                    <span className="text-xs tracking-wider text-gray-500">
                                        COMMERCIAL PRINTING PRESS
                                    </span>
                                    <span className="text-xs font-semibold text-[#D6AD60]">
                                        SYSTEM
                                    </span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Features */}
                    <section className="border-t border-white/10 bg-[#0C1421]/70">
                        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
                            <div className="mx-auto mb-12 max-w-2xl text-center">
                                <p className="text-xs font-semibold tracking-[0.25em] text-[#D6AD60]">
                                    SYSTEM FEATURES
                                </p>
                                <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
                                    Everything in One Workspace
                                </h2>
                                <p className="mt-4 text-sm leading-7 text-gray-400 sm:text-base">
                                    Simplify your daily printing operations
                                    with tools designed to keep your business
                                    organized.
                                </p>
                            </div>

                            <div className="grid gap-6 md:grid-cols-3">
                                {features.map((feature) => {
                                    const Icon = feature.icon;

                                    return (
                                        <div
                                            key={feature.title}
                                            className="rounded-2xl border border-white/10 bg-[#1D293B]/70 p-7 transition hover:-translate-y-1 hover:border-[#D6AD60]/40"
                                        >
                                            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#D6AD60]/10">
                                                <Icon className="h-6 w-6 text-[#D6AD60]" />
                                            </div>

                                            <h3 className="text-lg font-semibold text-white">
                                                {feature.title}
                                            </h3>

                                            <p className="mt-3 text-sm leading-7 text-gray-400">
                                                {feature.description}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </section>
                </main>

                {/* Footer */}
                <footer className="relative z-10 border-t border-white/10">
                    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-7 text-center sm:flex-row sm:text-left lg:px-8">
                        <div className="flex items-center gap-2">
                            <Printer className="h-4 w-4 text-[#D6AD60]" />
                            <span className="text-xs font-medium text-gray-400">
                                Commercial Printing Press Job Order Billing System
                            </span>
                        </div>

                        <p className="text-xs text-gray-500">
                            Streamlining printing operations.
                        </p>
                    </div>
                </footer>
            </div>
        </>
    );
}
