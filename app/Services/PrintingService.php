<?php

namespace App\Services;

use App\Models\Client;
use App\Models\JobPricingSpec;
use App\Models\PrintJob;
use App\Models\PrintJobDelivery;
use Illuminate\Support\Facades\DB;
use InvalidArgumentException;

class PrintingService
{
    private function clean(?string $value): ?string
    {
        if ($value === null) {
            return null;
        }

        $value = trim(strip_tags($value));

        return $value === '' ? null : $value;
    }

    private function normalizeColorMode(string $mode): string
    {
        $mode = strtolower(trim($mode));

        return match ($mode) {
            'cmyk', 'color', 'colour' => 'CMYK',
            'grayscale', 'gray' => 'Grayscale',
            default => throw new InvalidArgumentException(
                'Color mode must be CMYK or Grayscale.'
            ),
        };
    }

    public function calculateTotalCost(
        int $quantity,
        int $pages,
        float $rate,
        float $bindingFee
    ): float {
        if (
            $quantity < 1 ||
            $pages < 1 ||
            $rate < 0 ||
            $bindingFee < 0
        ) {
            throw new InvalidArgumentException(
                'Quantity and pages must be positive; prices cannot be negative.'
            );
        }

        return round(
            ($quantity * $pages * $rate) + $bindingFee,
            2
        );
    }

    public function createPricingSpec(array $data): JobPricingSpec
    {
        return DB::transaction(function () use ($data) {
            return JobPricingSpec::create([
                'color_mode' => $this->normalizeColorMode(
                    $data['color_mode']
                ),
                'unit_print_rate' => $data['unit_print_rate'],
                'binding_fee' => $data['binding_fee'],
            ]);
        });
    }

    public function updatePricingSpec(
        array $data,
        int $id
    ): JobPricingSpec {
        return DB::transaction(function () use ($data, $id) {
            $spec = JobPricingSpec::findOrFail($id);

            $spec->update([
                'color_mode' => $this->normalizeColorMode(
                    $data['color_mode']
                ),
                'unit_print_rate' => $data['unit_print_rate'],
                'binding_fee' => $data['binding_fee'],
            ]);

            return $spec->refresh();
        });
    }

    public function createPrintJob(array $data): PrintJob
    {
        return DB::transaction(function () use ($data) {
            $clientName = $this->clean($data['client_name']);
            $companyName = $this->clean(
                $data['company_name'] ?? null
            );

            if ($clientName === null) {
                throw new InvalidArgumentException(
                    'The client name cannot be empty.'
                );
            }

            $client = Client::firstOrCreate([
                'client_name' => $clientName,
                'company_name' => $companyName,
            ]);

            $job = PrintJob::create([
                'job_number' => trim($data['job_number']),
                'client_id' => $client->id,
                'print_paper_type_id' => $data['print_paper_type_id'],
                'job_pricing_spec_id' => $data['job_pricing_spec_id'],
                'quantity_copies' => $data['quantity_copies'],
                'page_count' => $data['page_count'],
            ]);

            PrintJobDelivery::create([
                'print_job_id' => $job->id,
                'delivery_status' => $data['delivery_status'],
            ]);

            return $job->load([
                'client',
                'printPaperType',
                'jobPricingSpec',
                'delivery',
            ]);
        });
    }

    public function updatePrintJob(
        array $data,
        int $id
    ): PrintJob {
        return DB::transaction(function () use ($data, $id) {
            $job = PrintJob::findOrFail($id);

            $clientName = $this->clean($data['client_name']);
            $companyName = $this->clean(
                $data['company_name'] ?? null
            );

            if ($clientName === null) {
                throw new InvalidArgumentException(
                    'The client name cannot be empty.'
                );
            }

            $client = Client::firstOrCreate([
                'client_name' => $clientName,
                'company_name' => $companyName,
            ]);

            $job->update([
                'job_number' => trim($data['job_number']),
                'client_id' => $client->id,
                'print_paper_type_id' => $data['print_paper_type_id'],
                'job_pricing_spec_id' => $data['job_pricing_spec_id'],
                'quantity_copies' => $data['quantity_copies'],
                'page_count' => $data['page_count'],
            ]);

            PrintJobDelivery::updateOrCreate(
                ['print_job_id' => $job->id],
                ['delivery_status' => $data['delivery_status']]
            );

            return $job->refresh()->load([
                'client',
                'printPaperType',
                'jobPricingSpec',
                'delivery',
            ]);
        });
    }
}