
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import { type FormEvent } from 'react';
import { ArrowLeft, Save } from 'lucide-react';

interface Client {
    id: number;
    client_name: string;
    company_name: string | null;
}

interface EditProps {
    client: Client;
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Clients', href: '/clients' },
    { title: 'Edit Client', href: '#' },
];

export default function EditClient({ client }: EditProps) {
    const { data, setData, put, processing, errors } = useForm({
        client_name: client.client_name,
        company_name: client.company_name ?? '',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();

        put(route('clients.update', client.id));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Edit Client" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div>
                    <Link
                        href={route('clients.index')}
                        className="mb-3 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                    >
                        <ArrowLeft className="size-4" />
                        Back to Clients
                    </Link>

                    <h1 className="text-2xl font-bold tracking-tight">
                        Edit Client
                    </h1>

                    <p className="mt-1 text-sm text-muted-foreground">
                        Update the registered client's information.
                    </p>
                </div>

                <div className="max-w-2xl rounded-xl border bg-card p-5 shadow-sm">
                    <form onSubmit={submit} className="space-y-5">
                        <div className="grid gap-2">
                            <label htmlFor="client_name" className="text-sm font-medium">
                                Client Name *
                            </label>

                            <input
                                id="client_name"
                                value={data.client_name}
                                onChange={(e) =>
                                    setData('client_name', e.target.value)
                                }
                                className="rounded-md border bg-background px-3 py-2"
                                required
                            />

                            {errors.client_name && (
                                <p className="text-sm text-red-500">
                                    {errors.client_name}
                                </p>
                            )}
                        </div>

                        <div className="grid gap-2">
                            <label htmlFor="company_name" className="text-sm font-medium">
                                Company Name
                            </label>

                            <input
                                id="company_name"
                                value={data.company_name}
                                onChange={(e) =>
                                    setData('company_name', e.target.value)
                                }
                                className="rounded-md border bg-background px-3 py-2"
                                placeholder="Optional"
                            />

                            {errors.company_name && (
                                <p className="text-sm text-red-500">
                                    {errors.company_name}
                                </p>
                            )}
                        </div>

                        <div className="flex justify-end gap-3">
                            <Link
                                href={route('clients.index')}
                                className="rounded-md border px-5 py-2 text-sm font-medium hover:bg-muted"
                            >
                                Cancel
                            </Link>

                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-50"
                            >
                                <Save className="size-4" />
                                {processing ? 'Updating...' : 'Update Client'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
