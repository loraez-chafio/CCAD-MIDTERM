import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm } from '@inertiajs/react';
import { type FormEvent } from 'react';
import { ArrowLeft, Save } from 'lucide-react';

interface PricingSpec {
    id: number;
    color_mode: 'CMYK' | 'Grayscale';
    unit_print_rate: number | string;
    binding_fee: number | string;
}

interface Props {
    spec: PricingSpec;
}

export default function PricingSpecsEdit({ spec }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        color_mode: spec.color_mode,
        unit_print_rate: String(spec.unit_print_rate),
        binding_fee: String(spec.binding_fee),
    });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        put(route('pricing-specs.update', spec.id));
    };

    return (
        <AppLayout>
            <Head title="Edit Pricing Specification" />

            <div className="mx-auto max-w-3xl space-y-6 p-4 md:p-6">
                <div>
                    <Link
                        href={route('pricing-specs.index')}
                        className="mb-3 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Pricing Specifications
                    </Link>
                    <h1 className="text-2xl font-bold">Edit Pricing Specification</h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Update the printing rate and binding fee.
                    </p>
                </div>

                <form onSubmit={submit} className="space-y-6 rounded-xl border bg-card p-6">
                    <div className="space-y-2">
                        <label htmlFor="color_mode" className="text-sm font-medium">
                            Color Mode
                        </label>
                        <select
                            id="color_mode"
                            value={data.color_mode}
                            onChange={(e) => setData('color_mode', e.target.value)}
                            className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                        >
                            <option value="CMYK">CMYK</option>
                            <option value="Grayscale">Grayscale</option>
                        </select>
                        {errors.color_mode && (
                            <p className="text-sm text-destructive">{errors.color_mode}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="unit_print_rate" className="text-sm font-medium">
                            Unit Print Rate (₱)
                        </label>
                        <input
                            id="unit_print_rate"
                            type="number"
                            min="0"
                            step="0.01"
                            value={data.unit_print_rate}
                            onChange={(e) => setData('unit_print_rate', e.target.value)}
                            className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                        />
                        {errors.unit_print_rate && (
                            <p className="text-sm text-destructive">{errors.unit_print_rate}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="binding_fee" className="text-sm font-medium">
                            Binding Fee (₱)
                        </label>
                        <input
                            id="binding_fee"
                            type="number"
                            min="0"
                            step="0.01"
                            value={data.binding_fee}
                            onChange={(e) => setData('binding_fee', e.target.value)}
                            className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                        />
                        {errors.binding_fee && (
                            <p className="text-sm text-destructive">{errors.binding_fee}</p>
                        )}
                    </div>

                    <div className="flex justify-end gap-3 border-t pt-5">
                        <Link
                            href={route('pricing-specs.index')}
                            className="rounded-md border px-4 py-2 text-sm hover:bg-muted"
                        >
                            Cancel
                        </Link>
                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-50"
                        >
                            <Save className="h-4 w-4" />
                            {processing ? 'Updating...' : 'Update Specification'}
                        </button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
