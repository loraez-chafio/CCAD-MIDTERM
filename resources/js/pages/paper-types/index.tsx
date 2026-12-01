import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type SharedData } from '@/types';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { FileText, Plus, Pencil, Trash2 } from 'lucide-react';

interface PaperType {
    id: number;
    name: string;
    gsm: number | null;
    paper_size: string | null;
    description: string | null;
    is_available: boolean;
    created_at: string;
}

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface PaperTypesPagination {
    data: PaperType[];
    links: PaginationLink[];
    current_page: number;
    last_page: number;
    from: number | null;
    to: number | null;
    total: number;
}

interface Props {
    paperTypes: PaperTypesPagination;
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Paper Types', href: '/paper-types' },
];

export default function Index({ paperTypes }: Props) {
    const { flash } = usePage<SharedData>().props;

    const deletePaperType = (paper: PaperType) => {
        if (
            !window.confirm(
                `Are you sure you want to delete ${paper.name}?`
            )
        ) {
            return;
        }

        router.delete(route('paper-types.destroy', paper.id), {
            preserveScroll: true,
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Paper Type Management" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Paper Type Management
                        </h1>

                        <p className="mt-1 text-sm text-muted-foreground">
                            Manage the paper materials used for printing jobs.
                        </p>
                    </div>

                    <Link
                        href={route('paper-types.create')}
                        className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
                    >
                        <Plus className="size-4" />
                        Add Paper Type
                    </Link>
                </div>

                {flash?.success && (
                    <div className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700 dark:border-green-900 dark:bg-green-950 dark:text-green-300">
                        {flash.success}
                    </div>
                )}

                {flash?.error && (
                    <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
                        {flash.error}
                    </div>
                )}

                <div className="rounded-xl border bg-card shadow-sm">
                    <div className="flex items-center justify-between border-b p-5">
                        <div className="flex items-center gap-3">
                            <div className="rounded-lg bg-primary/10 p-2 text-primary">
                                <FileText className="size-5" />
                            </div>

                            <div>
                                <h2 className="font-semibold">
                                    Registered Paper Types
                                </h2>
                                <p className="text-sm text-muted-foreground">
                                    {paperTypes.total} paper type(s) registered
                                </p>
                            </div>
                        </div>
                    </div>

                    {paperTypes.data.length > 0 ? (
                        <>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm">
                                    <thead className="bg-muted/50 text-xs uppercase text-muted-foreground">
                                        <tr>
                                            <th className="px-5 py-4">Paper Name</th>
                                            <th className="px-5 py-4">GSM</th>
                                            <th className="px-5 py-4">Paper Size</th>
                                            <th className="px-5 py-4">Description</th>
                                            <th className="px-5 py-4">Availability</th>
                                            <th className="px-5 py-4 text-right">Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y">
                                        {paperTypes.data.map((paper) => (
                                            <tr
                                                key={paper.id}
                                                className="hover:bg-muted/30"
                                            >
                                                <td className="px-5 py-4 font-medium">
                                                    {paper.name}
                                                </td>

                                                <td className="px-5 py-4">
                                                    {paper.gsm
                                                        ? `${paper.gsm} GSM`
                                                        : 'Not specified'}
                                                </td>

                                                <td className="px-5 py-4">
                                                    {paper.paper_size || 'Not specified'}
                                                </td>

                                                <td className="max-w-xs px-5 py-4 text-muted-foreground">
                                                    {paper.description || '—'}
                                                </td>

                                                <td className="px-5 py-4">
                                                    <span
                                                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                                                            paper.is_available
                                                                ? 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300'
                                                                : 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
                                                        }`}
                                                    >
                                                        {paper.is_available
                                                            ? 'Available'
                                                            : 'Unavailable'}
                                                    </span>
                                                </td>

                                                <td className="px-5 py-4">
                                                    <div className="flex justify-end gap-2">
                                                        <Link
                                                            href={route('paper-types.edit', paper.id)}
                                                            className="inline-flex items-center gap-1 rounded-md border px-3 py-2 text-xs font-medium hover:bg-muted"
                                                        >
                                                            <Pencil className="size-3.5" />
                                                            Edit
                                                        </Link>

                                                        <button
                                                            type="button"
                                                            onClick={() => deletePaperType(paper)}
                                                            className="inline-flex items-center gap-1 rounded-md border border-red-200 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 dark:border-red-900 dark:hover:bg-red-950"
                                                        >
                                                            <Trash2 className="size-3.5" />
                                                            Delete
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <div className="flex flex-col gap-3 border-t p-4 sm:flex-row sm:items-center sm:justify-between">
                                <p className="text-sm text-muted-foreground">
                                    Showing {paperTypes.from ?? 0} to {paperTypes.to ?? 0} of {paperTypes.total} records
                                </p>

                                <div className="flex flex-wrap gap-1">
                                    {paperTypes.links.map((link, index) => (
                                        <Link
                                            key={index}
                                            href={link.url ?? '#'}
                                            preserveScroll
                                            className={`rounded-md border px-3 py-2 text-xs ${
                                                link.active
                                                    ? 'border-primary bg-primary text-primary-foreground'
                                                    : 'hover:bg-muted'
                                            } ${
                                                !link.url
                                                    ? 'pointer-events-none opacity-40'
                                                    : ''
                                            }`}
                                            dangerouslySetInnerHTML={{
                                                __html: link.label,
                                            }}
                                        />
                                    ))}
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
                            <div className="mb-4 rounded-full bg-muted p-4">
                                <FileText className="size-8 text-muted-foreground" />
                            </div>

                            <h3 className="text-lg font-semibold">
                                No Paper Types Yet
                            </h3>

                            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                                Start by registering the paper materials your printing business uses.
                            </p>

                            <Link
                                href={route('paper-types.create')}
                                className="mt-5 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
                            >
                                <Plus className="size-4" />
                                Add Your First Paper Type
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}


