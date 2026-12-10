import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import {
    Printer,
    Plus,
    Pencil,
    Trash2,
    Lock,
} from 'lucide-react';

interface PrintJob {
    id: number;
    job_number: string;
    quantity_copies: number;
    page_count: number;
    client: {
        client_name: string;
        company_name: string | null;
    } | null;
    print_paper_type: {
        name: string;
    } | null;
    job_pricing_spec: {
        color_mode: string;
        unit_print_rate: string | number;
        binding_fee: string | number;
    } | null;
    delivery: {
        delivery_status: string;
    } | null;
}

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface PrintJobsProps {
    jobs: {
        data: PrintJob[];
        links: PaginationLink[];
        current_page: number;
        last_page: number;
        total: number;
    };
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Print Jobs', href: '/print-jobs' },
];

const currency = (amount: number) =>
    new Intl.NumberFormat('en-PH', {
        style: 'currency',
        currency: 'PHP',
    }).format(amount);

const getTotal = (job: PrintJob) => {
    if (!job.job_pricing_spec) return 0;

    return (
        job.quantity_copies *
        job.page_count *
        Number(job.job_pricing_spec.unit_print_rate)
    ) + Number(job.job_pricing_spec.binding_fee);
};

const getDisplayStatus = (status: string) => {
    return status.trim().toLowerCase() === 'delivered'
        ? 'Success'
        : status;
};

const statusStyle = (status: string) => {
    switch (status.trim().toLowerCase()) {
        case 'delivered':
            return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';

        case 'ready':
            return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';

        case 'in progress':
            return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';

        default:
            return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300';
    }
};

export default function Index({ jobs }: PrintJobsProps) {
    const deleteJob = (id: number, jobNumber: string) => {
        if (
            window.confirm(
                `Are you sure you want to delete job ${jobNumber}?`,
            )
        ) {
            router.delete(route('print-jobs.destroy', id));
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Print Jobs" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">

                {/* Page Header */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <div className="flex items-center gap-2">
                            <Printer className="size-6" />

                            <h1 className="text-2xl font-bold tracking-tight">
                                Print Jobs
                            </h1>
                        </div>

                        <p className="mt-1 text-sm text-muted-foreground">
                            Manage printing orders, billing, and transaction
                            statuses.
                        </p>
                    </div>

                    <Link
                        href={route('print-jobs.create')}
                        className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
                    >
                        <Plus className="size-4" />
                        Create Print Job
                    </Link>
                </div>

                {/* Printing Orders Table */}
                <div className="rounded-xl border bg-card shadow-sm">

                    <div className="flex items-center justify-between border-b p-5">
                        <div>
                            <h2 className="font-semibold">
                                Printing Orders
                            </h2>

                            <p className="text-sm text-muted-foreground">
                                {jobs.total} total printing jobs
                            </p>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">

                            <thead className="bg-muted/50">
                                <tr>
                                    <th className="px-5 py-3">Job Number</th>
                                    <th className="px-5 py-3">Client</th>
                                    <th className="px-5 py-3">Paper Type</th>
                                    <th className="px-5 py-3">Quantity</th>
                                    <th className="px-5 py-3">
                                        Transaction Status
                                    </th>
                                    <th className="px-5 py-3 text-right">
                                        Total Cost
                                    </th>
                                    <th className="px-5 py-3 text-center">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y">
                                {jobs.data.length > 0 ? (
                                    jobs.data.map((job) => {
                                        const status =
                                            job.delivery?.delivery_status ??
                                            'Pending';

                                        const isDelivered =
                                            status.trim().toLowerCase() ===
                                            'delivered';

                                        return (
                                            <tr
                                                key={job.id}
                                                className="hover:bg-muted/30"
                                            >
                                                <td className="px-5 py-4 font-medium">
                                                    {job.job_number}
                                                </td>

                                                <td className="px-5 py-4">
                                                    <div>
                                                        {job.client?.client_name ??
                                                            'N/A'}
                                                    </div>

                                                    <div className="text-xs text-muted-foreground">
                                                        {job.client?.company_name ??
                                                            ''}
                                                    </div>
                                                </td>

                                                <td className="px-5 py-4">
                                                    {job.print_paper_type?.name ??
                                                        'N/A'}
                                                </td>

                                                <td className="px-5 py-4">
                                                    {job.quantity_copies} ×{' '}
                                                    {job.page_count}
                                                </td>

                                                <td className="px-5 py-4">
                                                    <span
                                                        className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyle(status)}`}
                                                    >
                                                        {getDisplayStatus(status)}
                                                    </span>
                                                </td>

                                                <td className="px-5 py-4 text-right font-medium">
                                                    {currency(getTotal(job))}
                                                </td>

                                                {/* ACTIONS */}
                                                <td className="px-5 py-4">
                                                    <div className="flex items-center justify-center gap-2">
                                                        {isDelivered ? (
                                                            <div
                                                                className="flex items-center gap-2 rounded-md border border-green-200 bg-green-50 px-3 py-2 text-green-700 dark:border-green-900 dark:bg-green-950/30 dark:text-green-400"
                                                                title="Successful transactions cannot be edited"
                                                            >
                                                                <Lock className="size-4" />

                                                                <span className="text-xs font-medium">
                                                                    Locked
                                                                </span>
                                                            </div>
                                                        ) : (
                                                            <Link
                                                                href={route(
                                                                    'print-jobs.edit',
                                                                    job.id,
                                                                )}
                                                                className="rounded-md border p-2 hover:bg-muted"
                                                                title="Edit job"
                                                            >
                                                                <Pencil className="size-4" />
                                                            </Link>
                                                        )}

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                deleteJob(
                                                                    job.id,
                                                                    job.job_number,
                                                                )
                                                            }
                                                            className="rounded-md border border-red-200 p-2 text-red-600 hover:bg-red-50 dark:border-red-900 dark:hover:bg-red-950"
                                                            title="Delete job"
                                                        >
                                                            <Trash2 className="size-4" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={7}
                                            className="px-5 py-12 text-center text-muted-foreground"
                                        >
                                            No printing jobs found. Create your
                                            first printing order.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="flex flex-col gap-3 border-t p-4 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-sm text-muted-foreground">
                            Page {jobs.current_page} of {jobs.last_page}
                        </p>

                        <div className="flex flex-wrap gap-1">
                            {jobs.links.map((link, index) => (
                                <Link
                                    key={index}
                                    href={link.url ?? '#'}
                                    preserveScroll
                                    className={`rounded-md border px-3 py-2 text-sm ${
                                        link.active
                                            ? 'bg-primary text-primary-foreground'
                                            : 'hover:bg-muted'
                                    } ${
                                        !link.url
                                            ? 'pointer-events-none opacity-40'
                                            : ''
                                    }`}
                                >
                                    {link.label
                                        .replace('&laquo;', '«')
                                        .replace('&raquo;', '»')}
                                </Link>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </AppLayout>
    );
}
