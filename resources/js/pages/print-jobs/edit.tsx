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

interface PaperType {
    id: number;
    name: string;
}

interface PricingSpec {
    id: number;
    color_mode: string;
    unit_print_rate: string | number;
    binding_fee: string | number;
}

interface PrintJob {
    id: number;
    job_number: string;
    client_id: number;
    quantity_copies: number;
    page_count: number;
    client: {
        id: number;
        client_name: string;
        company_name: string | null;
    };
    print_paper_type: {
        id: number;
        name: string;
    };
    job_pricing_spec: {
        id: number;
        color_mode: string;
        unit_print_rate: string | number;
        binding_fee: string | number;
    };
    delivery: {
        delivery_status: string;
    } | null;
}

interface EditProps {
    job: PrintJob;
    clients: Client[];
    paperTypes: PaperType[];
    pricingSpecs: PricingSpec[];
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Print Jobs', href: '/print-jobs' },
    { title: 'Edit Print Job', href: '#' },
];

const currency = (amount: number) =>
    new Intl.NumberFormat('en-PH', {
        style: 'currency',
        currency: 'PHP',
    }).format(amount);

export default function Edit({
    job,
    clients,
    paperTypes,
    pricingSpecs,
}: EditProps) {
    const { data, setData, put, processing, errors } = useForm({
        client_id: String(job.client_id ?? job.client?.id ?? ''),
        print_paper_type_id: String(job.print_paper_type?.id ?? ''),
        job_pricing_spec_id: String(job.job_pricing_spec?.id ?? ''),
        quantity_copies: String(job.quantity_copies),
        page_count: String(job.page_count),
        delivery_status: job.delivery?.delivery_status ?? 'Pending',
    });

    const selectedClient = clients.find(
        (client) => String(client.id) === data.client_id,
    );

    const selectedPricing = pricingSpecs.find(
        (spec) => String(spec.id) === data.job_pricing_spec_id,
    );

    const totalCost = selectedPricing
        ? (
              Number(data.quantity_copies) *
              Number(data.page_count) *
              Number(selectedPricing.unit_print_rate)
          ) + Number(selectedPricing.binding_fee)
        : 0;

    const submit = (e: FormEvent) => {
        e.preventDefault();
        put(route('print-jobs.update', job.id));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Edit ${job.job_number}`} />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                {/* Page Header */}
                <div>
                    <Link
                        href={route('print-jobs.index')}
                        className="mb-3 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                    >
                        <ArrowLeft className="size-4" />
                        Back to Print Jobs
                    </Link>

                    <h1 className="text-2xl font-bold tracking-tight">
                        Edit Print Job
                    </h1>

                    <p className="mt-1 text-sm text-muted-foreground">
                        Update the information for {job.job_number}.
                    </p>
                </div>

                <form onSubmit={submit} className="space-y-6">
                    {/* Job Information */}
                    <div className="rounded-xl border bg-card p-5 shadow-sm">
                        <h2 className="mb-5 text-lg font-semibold">
                            Job Information
                        </h2>

                        <div className="grid gap-5 md:grid-cols-2">
                            <div className="grid gap-2">
                                <label className="text-sm font-medium">
                                    Job Number
                                </label>

                                <div className="rounded-md border bg-muted px-3 py-2 text-muted-foreground">
                                    {job.job_number}
                                </div>

                                <p className="text-xs text-muted-foreground">
                                    Automatically generated. This number cannot
                                    be changed.
                                </p>
                            </div>

                            <div className="grid gap-2">
                                <label
                                    htmlFor="client_id"
                                    className="text-sm font-medium"
                                >
                                    Select Client *
                                </label>

                                <select
                                    id="client_id"
                                    value={data.client_id}
                                    onChange={(e) =>
                                        setData('client_id', e.target.value)
                                    }
                                    className="rounded-md border bg-background px-3 py-2"
                                    required
                                >
                                    <option value="">
                                        Select a registered client
                                    </option>

                                    {clients.map((client) => (
                                        <option
                                            key={client.id}
                                            value={client.id}
                                        >
                                            {client.client_name}
                                        </option>
                                    ))}
                                </select>

                                {errors.client_id && (
                                    <p className="text-sm text-red-500">
                                        {errors.client_id}
                                    </p>
                                )}
                            </div>

                            <div className="grid gap-2 md:col-span-2">
                                <label className="text-sm font-medium">
                                    Company Name
                                </label>

                                <input
                                    value={selectedClient?.company_name ?? ''}
                                    readOnly
                                    className="rounded-md border bg-muted px-3 py-2 text-muted-foreground"
                                    placeholder="Automatically filled from selected client"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Printing Specifications */}
                    <div className="rounded-xl border bg-card p-5 shadow-sm">
                        <h2 className="mb-5 text-lg font-semibold">
                            Printing Specifications
                        </h2>

                        <div className="grid gap-5 md:grid-cols-2">
                            <div className="grid gap-2">
                                <label
                                    htmlFor="print_paper_type_id"
                                    className="text-sm font-medium"
                                >
                                    Paper Type *
                                </label>

                                <select
                                    id="print_paper_type_id"
                                    value={data.print_paper_type_id}
                                    onChange={(e) =>
                                        setData(
                                            'print_paper_type_id',
                                            e.target.value,
                                        )
                                    }
                                    className="rounded-md border bg-background px-3 py-2"
                                    required
                                >
                                    <option value="">Select paper type</option>

                                    {paperTypes.map((paper) => (
                                        <option
                                            key={paper.id}
                                            value={paper.id}
                                        >
                                            {paper.name}
                                        </option>
                                    ))}
                                </select>

                                {errors.print_paper_type_id && (
                                    <p className="text-sm text-red-500">
                                        {errors.print_paper_type_id}
                                    </p>
                                )}
                            </div>

                            <div className="grid gap-2">
                                <label
                                    htmlFor="job_pricing_spec_id"
                                    className="text-sm font-medium"
                                >
                                    Pricing Specification *
                                </label>

                                <select
                                    id="job_pricing_spec_id"
                                    value={data.job_pricing_spec_id}
                                    onChange={(e) =>
                                        setData(
                                            'job_pricing_spec_id',
                                            e.target.value,
                                        )
                                    }
                                    className="rounded-md border bg-background px-3 py-2"
                                    required
                                >
                                    <option value="">
                                        Select pricing specification
                                    </option>

                                    {pricingSpecs.map((spec) => (
                                        <option
                                            key={spec.id}
                                            value={spec.id}
                                        >
                                            {spec.color_mode} — ₱
                                            {Number(
                                                spec.unit_print_rate,
                                            ).toFixed(2)}{' '}
                                            per page
                                        </option>
                                    ))}
                                </select>

                                {errors.job_pricing_spec_id && (
                                    <p className="text-sm text-red-500">
                                        {errors.job_pricing_spec_id}
                                    </p>
                                )}
                            </div>

                            <div className="grid gap-2">
                                <label
                                    htmlFor="quantity_copies"
                                    className="text-sm font-medium"
                                >
                                    Quantity of Copies *
                                </label>

                                <input
                                    id="quantity_copies"
                                    type="number"
                                    min="1"
                                    value={data.quantity_copies}
                                    onChange={(e) =>
                                        setData(
                                            'quantity_copies',
                                            e.target.value,
                                        )
                                    }
                                    className="rounded-md border bg-background px-3 py-2"
                                    required
                                />

                                {errors.quantity_copies && (
                                    <p className="text-sm text-red-500">
                                        {errors.quantity_copies}
                                    </p>
                                )}
                            </div>

                            <div className="grid gap-2">
                                <label
                                    htmlFor="page_count"
                                    className="text-sm font-medium"
                                >
                                    Number of Pages *
                                </label>

                                <input
                                    id="page_count"
                                    type="number"
                                    min="1"
                                    value={data.page_count}
                                    onChange={(e) =>
                                        setData(
                                            'page_count',
                                            e.target.value,
                                        )
                                    }
                                    className="rounded-md border bg-background px-3 py-2"
                                    required
                                />

                                {errors.page_count && (
                                    <p className="text-sm text-red-500">
                                        {errors.page_count}
                                    </p>
                                )}
                            </div>

                            {/* Transaction Status */}
                            <div className="grid gap-2">
                                <label
                                    htmlFor="delivery_status"
                                    className="text-sm font-medium"
                                >
                                    Transaction Status *
                                </label>

                                <select
                                    id="delivery_status"
                                    value={data.delivery_status}
                                    onChange={(e) =>
                                        setData(
                                            'delivery_status',
                                            e.target.value,
                                        )
                                    }
                                    className="rounded-md border bg-background px-3 py-2"
                                    required
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="In Progress">
                                        In Progress
                                    </option>
                                    <option value="Ready">Ready</option>
                                    <option value="Delivered">Success</option>
                                </select>

                                {errors.delivery_status && (
                                    <p className="text-sm text-red-500">
                                        {errors.delivery_status}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Estimated Billing */}
                    <div className="rounded-xl border bg-card p-5 shadow-sm">
                        <h2 className="text-lg font-semibold">
                            Estimated Billing
                        </h2>

                        <p className="mt-2 text-sm text-muted-foreground">
                            (Quantity × Pages × Unit Print Rate) + Binding Fee
                        </p>

                        <p className="mt-3 text-3xl font-bold text-primary">
                            {currency(totalCost)}
                        </p>
                    </div>

                    {/* Form Actions */}
                    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                        <Link
                            href={route('print-jobs.index')}
                            className="rounded-md border px-5 py-2 text-center text-sm font-medium hover:bg-muted"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            disabled={processing || clients.length === 0}
                            className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-50"
                        >
                            <Save className="size-4" />
                            {processing ? 'Updating...' : 'Update Print Job'}
                        </button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
