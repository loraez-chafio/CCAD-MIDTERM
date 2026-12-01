
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import { type FormEvent, type ChangeEvent } from 'react';
import { ArrowLeft, Save, FileText } from 'lucide-react';

interface PaperType {
    id: number;
    name: string;
    gsm: number | null;
    paper_size: string | null;
    description: string | null;
    is_available: boolean;
}

interface Props {
    paperType: PaperType;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Paper Types',
        href: '/paper-types',
    },
    {
        title: 'Edit Paper Type',
        href: '#',
    },
];

export default function EditPaperType({ paperType }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        name: paperType.name ?? '',
        gsm: String(paperType.gsm ?? ''),
        paper_size: paperType.paper_size ?? '',
        description: paperType.description ?? '',
        is_available: paperType.is_available,
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();

        put(route('paper-types.update', paperType.id));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Edit Paper Type" />

            <div className="flex flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Edit Paper Type
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Update the details of this paper type.
                        </p>
                    </div>

                    <Link
                        href={route('paper-types.index')}
                        className="inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium transition hover:bg-muted"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Paper Types
                    </Link>
                </div>

                <div className="max-w-3xl rounded-xl border bg-card p-6 shadow-sm">
                    <div className="mb-6 flex items-center gap-3">
                        <div className="rounded-lg bg-amber-500/10 p-3 text-amber-600">
                            <FileText className="h-6 w-6" />
                        </div>

                        <div>
                            <h2 className="font-semibold">
                                Paper Information
                            </h2>
                            <p className="text-sm text-muted-foreground">
                                Modify the paper specifications below.
                            </p>
                        </div>
                    </div>

                    <form onSubmit={submit} className="space-y-5">
                        <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-medium">
                                Paper Name
                            </label>

                            <input
                                id="name"
                                type="text"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                maxLength={100}
                                required
                                placeholder="e.g. Bond Paper"
                                className="w-full rounded-md border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-ring"
                            />

                            {errors.name && (
                                <p className="text-sm text-red-500">{errors.name}</p>
                            )}
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">
                            <div className="space-y-2">
                                <label htmlFor="gsm" className="text-sm font-medium">
                                    Paper Weight (GSM)
                                </label>

                                <input
                                    id="gsm"
                                    type="number"
                                    value={data.gsm}
                                    onChange={(e) => setData('gsm', e.target.value)}
                                    min="1"
                                    max="1000"
                                    required
                                    placeholder="e.g. 80"
                                    className="w-full rounded-md border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-ring"
                                />

                                {errors.gsm && (
                                    <p className="text-sm text-red-500">{errors.gsm}</p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="paper_size" className="text-sm font-medium">
                                    Paper Size
                                </label>

                                <select
                                    id="paper_size"
                                    value={data.paper_size}
                                    onChange={(e) => setData('paper_size', e.target.value)}
                                    required
                                    className="w-full rounded-md border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-ring"
                                >
                                    <option value="">Select paper size</option>
                                    <option value="A4">A4</option>
                                    <option value="A3">A3</option>
                                    <option value="A5">A5</option>
                                    <option value="Letter">Letter</option>
                                    <option value="Legal">Legal</option>
                                    <option value="Long">Long</option>
                                    <option value="Short">Short</option>
                                    <option value="Custom">Custom</option>
                                </select>

                                {errors.paper_size && (
                                    <p className="text-sm text-red-500">{errors.paper_size}</p>
                                )}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="is_available" className="text-sm font-medium">
                                Availability
                            </label>

                            <select
                                id="is_available"
                                value={data.is_available ? '1' : '0'}
                                onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                                    setData('is_available', e.target.value === '1')
                                }
                                required
                                className="w-full rounded-md border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-ring"
                            >
                                <option value="1">Available</option>
                                <option value="0">Unavailable</option>
                            </select>

                            {errors.is_available && (
                                <p className="text-sm text-red-500">
                                    {errors.is_available}
                                </p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="description" className="text-sm font-medium">
                                Description
                                <span className="ml-1 text-muted-foreground">
                                    (Optional)
                                </span>
                            </label>

                            <textarea
                                id="description"
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                maxLength={1000}
                                rows={4}
                                placeholder="Enter additional paper details..."
                                className="w-full resize-y rounded-md border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-ring"
                            />

                            {errors.description && (
                                <p className="text-sm text-red-500">
                                    {errors.description}
                                </p>
                            )}
                        </div>

                        <div className="flex flex-col-reverse gap-3 border-t pt-5 sm:flex-row sm:justify-end">
                            <Link
                                href={route('paper-types.index')}
                                className="rounded-md border px-5 py-2 text-center text-sm font-medium transition hover:bg-muted"
                            >
                                Cancel
                            </Link>

                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#D6AD60] px-5 py-2 text-sm font-semibold text-[#101827] transition hover:bg-[#c69b4e] disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <Save className="h-4 w-4" />
                                {processing ? 'Updating...' : 'Update Paper Type'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}

