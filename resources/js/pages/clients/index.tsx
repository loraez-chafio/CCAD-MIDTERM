import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type SharedData } from '@/types';
import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { type FormEvent } from 'react';

import {
    Users,
    Plus,
    Pencil,
    Trash2,
    CheckCircle2,
    AlertCircle,
} from 'lucide-react';

interface Client {
    id: number;
    client_name: string;
    company_name: string | null;
    created_at: string;
}

interface ClientsProps {
    clients: {
        data: Client[];
        links: {
            url: string | null;
            label: string;
            active: boolean;
        }[];
    };
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Clients', href: '/clients' },
];

export default function ClientsIndex({ clients }: ClientsProps) {
    const { flash } = usePage<SharedData>().props;

    const { data, setData, post, processing, errors, reset } = useForm({
        client_name: '',
        company_name: '',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();

        post(route('clients.store'), {
            onSuccess: () => reset(),
        });
    };

    const deleteClient = (client: Client) => {
        if (
            window.confirm(
                `Are you sure you want to delete ${client.client_name}?`
            )
        ) {
            router.delete(route('clients.destroy', client.id));
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Client Management" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">

                {/* Success Notification */}
                {flash?.success && (
                    <div
                        role="status"
                        aria-live="polite"
                        className="flex items-center gap-3 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-4 text-emerald-700 dark:text-emerald-400"
                    >
                        <CheckCircle2 className="size-5 shrink-0" />
                        <p className="text-sm font-medium">
                            {flash.success}
                        </p>
                    </div>
                )}

                {/* Error Notification */}
                {flash?.error && (
                    <div
                        role="alert"
                        aria-live="assertive"
                        className="flex items-center gap-3 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-red-700 dark:text-red-400"
                    >
                        <AlertCircle className="size-5 shrink-0" />
                        <p className="text-sm font-medium">
                            {flash.error}
                        </p>
                    </div>
                )}

                {/* Page Header */}
                <div>
                    <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-primary/10 p-3">
                            <Users className="size-6 text-primary" />
                        </div>

                        <div>
                            <h1 className="text-2xl font-bold tracking-tight">
                                Client Management
                            </h1>

                            <p className="text-sm text-muted-foreground">
                                Register and manage your printing press clients.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Register New Client */}
                <div className="rounded-xl border bg-card p-5 shadow-sm">
                    <h2 className="mb-4 text-lg font-semibold">
                        Register New Client
                    </h2>

                    <form onSubmit={submit} className="space-y-4">
                        <div className="grid gap-4 md:grid-cols-2">

                            {/* Client Name */}
                            <div className="grid gap-2">
                                <label
                                    htmlFor="client_name"
                                    className="text-sm font-medium"
                                >
                                    Client Name *
                                </label>

                                <input
                                    id="client_name"
                                    value={data.client_name}
                                    onChange={(e) =>
                                        setData('client_name', e.target.value)
                                    }
                                    className="rounded-md border bg-background px-3 py-2"
                                    placeholder="Enter client's full name"
                                    required
                                />

                                {errors.client_name && (
                                    <p className="text-sm text-red-500">
                                        {errors.client_name}
                                    </p>
                                )}
                            </div>

                            {/* Company Name */}
                            <div className="grid gap-2">
                                <label
                                    htmlFor="company_name"
                                    className="text-sm font-medium"
                                >
                                    Company Name
                                </label>

                                <input
                                    id="company_name"
                                    value={data.company_name}
                                    onChange={(e) =>
                                        setData('company_name', e.target.value)
                                    }
                                    className="rounded-md border bg-background px-3 py-2"
                                    placeholder="Enter company name (optional)"
                                />

                                {errors.company_name && (
                                    <p className="text-sm text-red-500">
                                        {errors.company_name}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="flex justify-end">
                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-50"
                            >
                                <Plus className="size-4" />
                                {processing ? 'Saving...' : 'Add Client'}
                            </button>
                        </div>
                    </form>
                </div>

                {/* Registered Clients */}
                <div className="rounded-xl border bg-card shadow-sm">
                    <div className="border-b p-5">
                        <h2 className="text-lg font-semibold">
                            Registered Clients
                        </h2>

                        <p className="mt-1 text-sm text-muted-foreground">
                            Clients available for printing job transactions.
                        </p>
                    </div>

                    {/* Clients Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-muted/50">
                                <tr className="text-left">
                                    <th className="px-5 py-3 font-medium">
                                        Client Name
                                    </th>

                                    <th className="px-5 py-3 font-medium">
                                        Company Name
                                    </th>

                                    <th className="px-5 py-3 font-medium">
                                        Date Registered
                                    </th>

                                    <th className="px-5 py-3 text-right font-medium">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {clients.data.length > 0 ? (
                                    clients.data.map((client) => (
                                        <tr
                                            key={client.id}
                                            className="border-t"
                                        >
                                            <td className="px-5 py-4 font-medium">
                                                {client.client_name}
                                            </td>

                                            <td className="px-5 py-4 text-muted-foreground">
                                                {client.company_name || 'No company'}
                                            </td>

                                            <td className="px-5 py-4 text-muted-foreground">
                                                {new Date(
                                                    client.created_at
                                                ).toLocaleDateString('en-PH')}
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex justify-end gap-2">

                                                    {/* Edit */}
                                                    <Link
                                                        href={route(
                                                            'clients.edit',
                                                            client.id
                                                        )}
                                                        className="inline-flex items-center gap-1 rounded-md border px-3 py-2 hover:bg-muted"
                                                    >
                                                        <Pencil className="size-4" />
                                                        Edit
                                                    </Link>

                                                    {/* Delete */}
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            deleteClient(client)
                                                        }
                                                        className="inline-flex items-center gap-1 rounded-md border border-red-200 px-3 py-2 text-red-600 hover:bg-red-50"
                                                    >
                                                        <Trash2 className="size-4" />
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={4}
                                            className="px-5 py-10 text-center text-muted-foreground"
                                        >
                                            No clients registered yet.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="flex flex-wrap justify-center gap-2 border-t p-4">
                        {clients.links.map((link, index) => (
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
                                <span
                                    dangerouslySetInnerHTML={{
                                        __html: link.label,
                                    }}
                                />
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
