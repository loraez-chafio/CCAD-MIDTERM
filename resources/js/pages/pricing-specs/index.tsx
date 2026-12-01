
import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { Plus, Pencil, Trash2, Settings2 } from 'lucide-react';

interface PricingSpec {
    id: number;
    color_mode: 'CMYK' | 'Grayscale';
    unit_print_rate: number | string;
    binding_fee: number | string;
    print_jobs_count: number;
}

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface Props {
    pricingSpecs: {
        data: PricingSpec[];
        links: PaginationLink[];
        current_page: number;
        last_page: number;
        total: number;
    };
}

export default function PricingSpecsIndex({ pricingSpecs }: Props) {
    const deleteSpec = (id: number) => {
        if (window.confirm('Are you sure you want to delete this pricing specification?')) {
            router.delete(route('pricing-specs.destroy', id));
        }
    };

    return (
        <AppLayout>
            <Head title="Pricing Specifications" />

            <div className="space-y-6 p-4 md:p-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Pricing Specifications</h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Manage printing rates and binding fees.
                        </p>
                    </div>

                    <Link
                        href={route('pricing-specs.create')}
                        className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
                    >
                        <Plus className="h-4 w-4" />
                        Add Pricing Specification
                    </Link>
                </div>

                <div className="overflow-hidden rounded-xl border bg-card">
                    <div className="border-b p-4">
                        <div className="flex items-center gap-2 font-semibold">
                            <Settings2 className="h-5 w-5" />
                            Pricing Records
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                            {pricingSpecs.total} pricing specification(s) recorded.
                        </p>
                    </div>

                    {pricingSpecs.data.length === 0 ? (
                        <div className="p-10 text-center">
                            <Settings2 className="mx-auto mb-3 h-10 w-10 text-muted-foreground" />
                            <p className="font-medium">No pricing specifications found.</p>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Add your first pricing specification to get started.
                            </p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-muted/50 text-muted-foreground">
                                    <tr>
                                        <th className="px-4 py-3 font-medium">#</th>
                                        <th className="px-4 py-3 font-medium">Color Mode</th>
                                        <th className="px-4 py-3 font-medium">Unit Print Rate</th>
                                        <th className="px-4 py-3 font-medium">Binding Fee</th>
                                        <th className="px-4 py-3 font-medium">Jobs Using This</th>
                                        <th className="px-4 py-3 text-right font-medium">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y">
                                    {pricingSpecs.data.map((spec) => (
                                        <tr key={spec.id} className="hover:bg-muted/30">
                                            <td className="px-4 py-3">{spec.id}</td>
                                            <td className="px-4 py-3">
                                                <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium">
                                                    {spec.color_mode}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 font-medium">
                                                ₱{Number(spec.unit_print_rate).toFixed(2)}
                                            </td>
                                            <td className="px-4 py-3">
                                                ₱{Number(spec.binding_fee).toFixed(2)}
                                            </td>
                                            <td className="px-4 py-3">{spec.print_jobs_count}</td>
                                            <td className="px-4 py-3">
                                                <div className="flex justify-end gap-2">
                                                    <Link
                                                        href={route('pricing-specs.edit', spec.id)}
                                                        className="inline-flex items-center gap-1 rounded-md border px-3 py-1.5 hover:bg-muted"
                                                    >
                                                        <Pencil className="h-3.5 w-3.5" />
                                                        Edit
                                                    </Link>
                                                    <button
                                                        type="button"
                                                        onClick={() => deleteSpec(spec.id)}
                                                        disabled={spec.print_jobs_count > 0}
                                                        title={
                                                            spec.print_jobs_count > 0
                                                                ? 'This specification is being used by existing jobs.'
                                                                : 'Delete pricing specification'
                                                        }
                                                        className="inline-flex items-center gap-1 rounded-md border border-destructive/30 px-3 py-1.5 text-destructive hover:bg-destructive/10 disabled:cursor-not-allowed disabled:opacity-40"
                                                    >
                                                        <Trash2 className="h-3.5 w-3.5" />
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {pricingSpecs.last_page > 1 && (
                        <div className="flex flex-wrap items-center justify-between gap-3 border-t p-4">
                            <p className="text-sm text-muted-foreground">
                                Page {pricingSpecs.current_page} of {pricingSpecs.last_page}
                            </p>
                            <div className="flex flex-wrap gap-1">
                                {pricingSpecs.links.map((link, index) => (
                                    <Link
                                        key={index}
                                        href={link.url ?? '#'}
                                        preserveScroll
                                        className={`rounded-md border px-3 py-1.5 text-sm ${
                                            link.active
                                                ? 'bg-primary text-primary-foreground'
                                                : 'hover:bg-muted'
                                        } ${!link.url ? 'pointer-events-none opacity-40' : ''}`}
                                    >
                                        <span
                                            dangerouslySetInnerHTML={{
                                                __html: link.label
                                                    .replace('&laquo;', '«')
                                                    .replace('&raquo;', '»'),
                                            }}
                                        />
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
