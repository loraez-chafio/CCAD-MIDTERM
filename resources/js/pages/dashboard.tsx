
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import {
    Printer,
    Clock,
    LoaderCircle,
    CheckCircle,
    PhilippinePeso,
    ArrowRight,
    FileText,
    TrendingUp,
    Sparkles,
    Plus,
    Users,
    Calculator,
} from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

interface DashboardProps {
    stats: {
        totalJobs: number;
        pendingJobs: number;
        inProgressJobs: number;
        deliveredJobs: number;
        totalBilling: number;
    };
}

const currency = (amount: number) =>
    new Intl.NumberFormat('en-PH', {
        style: 'currency',
        currency: 'PHP',
    }).format(amount);

export default function Dashboard({ stats }: DashboardProps) {
    const cards = [
        {
            title: 'Total Jobs',
            value: stats.totalJobs,
            description: 'All registered printing orders',
            icon: Printer,
            href: '/print-jobs',
            iconStyle:
                'bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400',
        },
        {
            title: 'Pending Jobs',
            value: stats.pendingJobs,
            description: 'Waiting to be processed',
            icon: Clock,
            href: '/print-jobs?status=Pending',
            iconStyle:
                'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400',
        },
        {
            title: 'In Progress',
            value: stats.inProgressJobs,
            description: 'Currently being processed',
            icon: LoaderCircle,
            href: '/print-jobs?status=In%20Progress',
            iconStyle:
                'bg-violet-100 text-violet-700 dark:bg-violet-500/10 dark:text-violet-400',
        },
        {
            title: 'Delivered',
            value: stats.deliveredJobs,
            description: 'Successfully completed',
            icon: CheckCircle,
            href: '/print-jobs?status=Delivered',
            iconStyle:
                'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400',
        },
    ];

    const quickActions = [
        {
            title: 'Create Print Job',
            href: '/print-jobs/create',
            icon: Printer,
        },
        {
            title: 'Add Client',
            href: '/clients/create',
            icon: Users,
        },
        {
            title: 'Add Pricing Specification',
            href: '/pricing-specs/create',
            icon: Calculator,
        },
        {
            title: 'Add Paper Type',
            href: '/paper-types/create',
            icon: FileText,
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:gap-8 md:p-6">

                {/* Welcome Header */}
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-950 via-blue-950 to-blue-800 p-6 text-white shadow-lg md:p-8">
                    <div className="relative z-10 flex flex-col gap-6">
                        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                            <div className="max-w-xl">
                                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-blue-100">
                                    <Sparkles className="size-3.5" />
                                    PRINTING PRESS MANAGEMENT SYSTEM
                                </div>

                                <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
                                    Printing Press Dashboard
                                </h1>

                                <p className="mt-2 text-sm leading-relaxed text-blue-100/80 md:text-base">
                                    Manage your printing orders, monitor job
                                    progress, and keep track of your billing
                                    activities in one place.
                                </p>
                            </div>

                            <div className="hidden items-center justify-center rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm sm:flex">
                                <Printer className="size-14 text-white" strokeWidth={1.4} />
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="border-t border-white/15 pt-5">
                            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-blue-100/80">
                                Quick Actions
                            </p>

                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                                {quickActions.map((action) => {
                                    const Icon = action.icon;

                                    return (
                                        <Link
                                            key={action.title}
                                            href={action.href}
                                            className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-sm font-semibold text-white shadow-sm backdrop-blur-sm transition-all hover:border-[#D6AD60] hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AD60]"
                                        >
                                            <Plus className="size-4 text-[#E6C27A]" />
                                            <Icon className="size-4" />
                                            <span>{action.title}</span>
                                            <ArrowRight className="ml-auto size-3.5 opacity-60 transition-transform group-hover:translate-x-1" />
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    <div className="pointer-events-none absolute -right-12 -top-24 size-72 rounded-full border border-white/10" />
                    <div className="pointer-events-none absolute -right-2 -top-14 size-52 rounded-full border border-white/10" />
                    <div className="pointer-events-none absolute -bottom-32 right-40 size-64 rounded-full bg-blue-400/10 blur-3xl" />
                </div>

                {/* Statistics */}
                <section className="space-y-4">
                    <div>
                        <h2 className="text-lg font-semibold tracking-tight">
                            Job Overview
                        </h2>

                        <p className="text-sm text-muted-foreground">
                            A quick summary of your printing operations. Click a card to view its jobs.
                        </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {cards.map((card) => {
                            const Icon = card.icon;

                            return (
                                <Link
                                    key={card.title}
                                    href={card.href}
                                    className="group block rounded-xl border bg-card p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#D6AD60] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AD60]"
                                >
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-muted-foreground">
                                                {card.title}
                                            </p>

                                            <h3 className="mt-3 text-3xl font-bold tracking-tight">
                                                {card.value.toLocaleString('en-PH')}
                                            </h3>
                                        </div>

                                        <div className={`rounded-xl p-3 ${card.iconStyle}`}>
                                            <Icon className="size-5" />
                                        </div>
                                    </div>

                                    <p className="mt-4 text-xs text-muted-foreground">
                                        {card.description}
                                    </p>

                                    <div className="mt-3 flex items-center gap-1 text-xs font-semibold text-[#B58B43] opacity-0 transition-opacity group-hover:opacity-100">
                                        View Jobs
                                        <ArrowRight className="size-3" />
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </section>

                {/* Billing Overview */}
                <section className="grid gap-4 lg:grid-cols-3">
                    <div className="relative overflow-hidden rounded-xl border bg-card p-5 shadow-sm lg:col-span-2 md:p-6">
                        <div className="relative z-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                            <div>
                                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                                    <div className="rounded-lg bg-blue-100 p-2 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
                                        <PhilippinePeso className="size-5" />
                                    </div>

                                    Total Billing Overview
                                </div>

                                <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
                                    {currency(stats.totalBilling)}
                                </h2>

                                <p className="mt-2 text-sm text-muted-foreground">
                                    Combined calculated cost of all printing jobs.
                                </p>
                            </div>

                            <div className="hidden rounded-2xl bg-blue-50 p-5 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400 sm:block">
                                <TrendingUp className="size-9" />
                            </div>
                        </div>

                        <div className="pointer-events-none absolute -bottom-16 -right-12 size-48 rounded-full bg-blue-500/5 blur-2xl" />
                    </div>

                    {/* Order Summary */}
                    <div className="flex flex-col justify-between rounded-xl border bg-card p-5 shadow-sm md:p-6">
                        <div>
                            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                                <FileText className="size-4" />
                                Order Summary
                            </div>

                            <p className="mt-4 text-3xl font-bold">
                                {stats.totalJobs === 0
                                    ? '0%'
                                    : `${Math.round((stats.deliveredJobs / stats.totalJobs) * 100)}%`}
                            </p>

                            <p className="mt-1 text-sm text-muted-foreground">
                                Delivery completion rate
                            </p>
                        </div>

                        <div className="mt-5">
                            <div className="mb-2 flex justify-between text-xs text-muted-foreground">
                                <span>Delivered orders</span>

                                <span>
                                    {stats.deliveredJobs} / {stats.totalJobs}
                                </span>
                            </div>

                            <div className="h-2 overflow-hidden rounded-full bg-muted">
                                <div
                                    className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                                    style={{
                                        width: `${stats.totalJobs === 0 ? 0 : Math.min(100, (stats.deliveredJobs / stats.totalJobs) * 100)}%`,
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </AppLayout>
    );
}
