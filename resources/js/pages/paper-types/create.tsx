import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import { type FormEvent, type ChangeEvent } from 'react';
import { ArrowLeft, Save, FileText } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Paper Types', href: '/paper-types' },
    { title: 'Add Paper Type', href: '/paper-types/create' },
];

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        gsm: '',
        paper_size: '',
        description: '',
        is_available: true,
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post(route('paper-types.store'));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Add Paper Type" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div>
                    <Link
                        href={route('paper-types.index')}
                        className="mb-3 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                    >
                        <ArrowLeft className="size-4" />
                        Back to Paper Types
                    </Link>

                    <h1 className="text-2xl font-bold tracking-tight">
                        Add Paper Type
                    </h1>

                    <p className="mt-1 text-sm text-muted-foreground">
                        Register a new paper material for your printing jobs.
                    </p>
                </div>

                <form onSubmit={submit} className="space-y-6">
                    <div className="rounded-xl border bg-card p-5 shadow-sm">
                        <div className="mb-5 flex items-center gap-3">
                            <div className="rounded-lg bg-primary/10 p-2 text-primary">
                                <FileText className="size-5" />
                            </div>

                            <div>
                                <h2 className="font-semibold">
                                    Paper Information
                                </h2>
                                <p className="text-sm text-muted-foreground">
                                    Enter the paper's specifications.
                                </p>
                            </div>
                        </div>

                        <div className="grid gap-5 md:grid-cols-2">
                            <div className="grid gap-2">
                                <label htmlFor="name" className="text-sm font-medium">
                                    Paper Name *
                                </label>

                                <input
                                    id="name"
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    placeholder="e.g. Bond Paper"
                                    maxLength={100}
                                    className="rounded-md border bg-background px-3 py-2"
                                    required
                                />

                                {errors.name && (
                                    <p className="text-sm text-red-500">{errors.name}</p>
                                )}
                            </div>

                            <div className="grid gap-2">
                                <label htmlFor="gsm" className="text-sm font-medium">
                                    Paper Weight (GSM) *
                                </label>

                                <input
                                    id="gsm"
                                    type="number"
                                    min="1"
                                    max="1000"
                                    value={data.gsm}
                                    onChange={(e) => setData('gsm', e.target.value)}
                                    placeholder="e.g. 80"
                                    className="rounded-md border bg-background px-3 py-2"
                                    required
                                />

                                {errors.gsm && (
                                    <p className="text-sm text-red-500">{errors.gsm}</p>
                                )}
                            </div>

                            <div className="grid gap-2">
                                <label htmlFor="paper_size" className="text-sm font-medium">
                                    Paper Size *
                                </label>

                                <select
                                    id="paper_size"
                                    value={data.paper_size}
                                    onChange={(e) => setData('paper_size', e.target.value)}
                                    className="rounded-md border bg-background px-3 py-2"
                                    required
                                >
                                    <option value="">Select paper size</option>
                                    <option value="A4">A4</option>
                                    <option value="A3">A3</option>
                                    <option value="A5">A5</option>
                                    <option value="Letter">Letter</option>
                                    <option value="Legal">Legal</option>
                                    <option value="Long">Long (8.5 × 13)</option>
                                    <option value="Short">Short (8.5 × 11)</option>
                                    <option value="Custom">Custom Size</option>
                                </select>

                                {errors.paper_size && (
                                    <p className="text-sm text-red-500">{errors.paper_size}</p>
                                )}
                            </div>

                            <div className="grid gap-2">
                                <label htmlFor="is_available" className="text-sm font-medium">
                                    Availability *
                                </label>

                                <select
                                    id="is_available"
                                    value={data.is_available ? '1' : '0'}
                                    onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                                        setData('is_available', e.target.value === '1')
                                    }
                                    className="rounded-md border bg-background px-3 py-2"
                                    required
                                >
                                    <option value="1">Available</option>
                                    <option value="0">Unavailable</option>
                                </select>
                                {errors.is_available && (
                                    <p className="text-sm text-red-500">{errors.is_available}</p>
                                )}
                            </div>

                            <div className="grid gap-2 md:col-span-2">
                                <label htmlFor="description" className="text-sm font-medium">
                                    Description
                                </label>

                                <textarea
                                    id="description"
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    placeholder="Enter additional details about this paper..."
                                    rows={4}
                                    maxLength={1000}
                                    className="resize-y rounded-md border bg-background px-3 py-2"
                                />

                                {errors.description && (
                                    <p className="text-sm text-red-500">
                                        {errors.description}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                        <Link
                            href={route('paper-types.index')}
                            className="rounded-md border px-5 py-2 text-center text-sm font-medium hover:bg-muted"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-50"
                        >
                            <Save className="size-4" />
                            {processing ? 'Saving...' : 'Save Paper Type'}
                        </button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}

