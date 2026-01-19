<?php

namespace App\Services;

use App\DTO\Request\SubmitActivityEvaluationDTO;
use App\DTO\Response\ListActivityEvaluationDTO;
use App\DTO\Response\SingleActivityAfterEvaluationDTO;
use App\DTO\Response\SingleActivityEvaluationDTO;
use App\Models\ActivityEvaluation;
use App\Repository\ActivityEvaluationRepository;
use Carbon\Carbon;
use Illuminate\Http\Request;
use PhpOffice\PhpWord\IOFactory;
use PhpOffice\PhpWord\PhpWord;
use PhpOffice\PhpWord\SimpleType\Jc;

class ActivityEvaluationService
{
    /**
     * Create a new class instance.
     */
    public function __construct(private readonly ActivityEvaluationRepository $activityEvaluationRepository, private readonly UtilService $utilService) {}

    public function getAllActivityEvaluation(Request $request): array
    {
        $activityEvaluations = $this->activityEvaluationRepository->getAllActivityEvaluation($request);
        return ListActivityEvaluationDTO::fromCollection($activityEvaluations);
    }

    public function getActivityEvaluationByID(string $app_id): SingleActivityEvaluationDTO
    {
        $activityEvaluation = $this->activityEvaluationRepository->getActivityEvaluationByID($app_id);
        return SingleActivityEvaluationDTO::fromModel($activityEvaluation);
    }

    public function saveActivityEvaluation(SubmitActivityEvaluationDTO $dto): ActivityEvaluation
    {
        $dto->final_results = array_sum($dto->reviews) / 4;
        return $this->activityEvaluationRepository->saveActivityEvaluation($dto);
    }

    public function getActivityAfterEvaluation(string $evaluation_id): SingleActivityAfterEvaluationDTO
    {
        $activityEvaluation = $this->activityEvaluationRepository->getActivityEvaluationByID($evaluation_id);
        return SingleActivityAfterEvaluationDTO::fromModel($activityEvaluation);
    }

    public function generateActivityAfterEvaluationReport(string $app_id)
    {
        $activityEvaluation = $this->activityEvaluationRepository->getActivityEvaluationByID($app_id);
        $activityEvaluationModel = SingleActivityAfterEvaluationDTO::fromModel($activityEvaluation);

        $phpWord = new PhpWord();
        $section = $phpWord->addSection([
            'paperSize'   => 'A4',
            'marginTop'    => 1440,
            'marginBottom' => 1440,
            'marginLeft'   => 1440,
            'marginRight'  => 1440,
        ]);

        $header = $section->addHeader('first');

        $header->addImage(
            public_path('/fpsi-header.jpg'),
            [
                'width' => 55,
                'height' => 90,
                'wrappingStyle' => 'infront',
                'positioning' => 'absolute',
                'posHorizontal' => \PhpOffice\PhpWord\Style\Image::POSITION_HORIZONTAL_LEFT,
                'posVertical' => \PhpOffice\PhpWord\Style\Image::POSITION_VERTICAL_TOP,
                'posHorizontalRel' => 'margin',
                'posVerticalRel' => 'line',
            ]
        );

        $section->addText(
            'LAPORAN PELAKSANAAN KERJA SAMA',
            ['bold' => true, 'size' => 12],
            ['alignment' => \PhpOffice\PhpWord\SimpleType\Jc::CENTER, 'spaceAfter' => 0, 'spaceBefore' => 600]
        );

        $section->addText(
            'FAKULTAS PSIKOLOGI UI',
            ['bold' => true, 'size' => 12],
            ['alignment' => \PhpOffice\PhpWord\SimpleType\Jc::CENTER]
        );

        $section->addTextBreak(1);

        $tableStyle = [
            'borderSize'  => 6,
            'borderColor' => '000000',
            'cellMargin'  => 120,
        ];

        $phpWord->addTableStyle('FormTable', $tableStyle);


        $table1 = $section->addTable('FormTable');

        for ($i = 0; $i < 6; $i++) {
            $table1->addRow(10);
            if ($i === 0) {
                $table1->addCell(3500)->addText('Tanggal Monitoring');
                $table1->addCell(600)->addText(':', [], ['alignment' => Jc::CENTER]);
                $table1->addCell(4900)->addText(Carbon::parse($activityEvaluationModel->created_at)->setTimezone('Asia/Jakarta')->locale('id')->translatedFormat('d F Y'));
            }
            if ($i === 1) {
                $table1->addCell(3500)->addText('Nama Mitra');
                $table1->addCell(600)->addText(':', [], ['alignment' => Jc::CENTER]);
                $table1->addCell(4900)->addText($activityEvaluationModel->partner_name);
            }
            if ($i === 2) {
                $table1->addCell(3500)->addText('Jenis Dokumen');
                $table1->addCell(600)->addText(':', [], ['alignment' => Jc::CENTER]);
                $table1->addCell(4900)->addText($activityEvaluationModel->cooperation_type);
            }
            if ($i === 3) {
                $table1->addCell(3500)->addText('Nomor MoU/PKS');
                $table1->addCell(600)->addText(':', [], ['alignment' => Jc::CENTER]);
                $table1->addCell(4900)->addText($activityEvaluationModel->cooperation_number);
            }
            if ($i === 4) {
                $table1->addCell(3500)->addText('Perihal Kerjasama');
                $table1->addCell(600)->addText(':', [], ['alignment' => Jc::CENTER]);
                $table1->addCell(4900)->addText($activityEvaluationModel->cooperation_name);
            }
            if ($i === 5) {
                $table1->addCell(3500)->addText('Periode Kerjasama');
                $table1->addCell(600)->addText(':', [], ['alignment' => Jc::CENTER]);
                $table1->addCell(4900)->addText(Carbon::parse($activityEvaluationModel->start_date)->setTimezone('Asia/Jakarta')->locale('id')->translatedFormat('d F Y')
                    . ' - ' . Carbon::parse($activityEvaluationModel->end_date)->setTimezone('Asia/Jakarta')->locale('id')->translatedFormat('d F Y'));
            }
        }

        $section->addTextBreak(1);
        $noBorderStyle = [
            'borderTopSize' => 0,
            'borderBottomSize' => 0,
            'borderLeftSize' => 0,
            'borderRightSize' => 0,
        ];

        $table2 = $section->addTable('FormTable');
        $table2->addRow(700);
        $cell1 = $table2->addCell(600, ['vMerge' => 'restart']);
        $cell1->addText('1.');
        $cell2 = $table2->addCell(2900, ['vMerge' => 'restart']);
        $cell2->addText('Pihak yang bertanda tangan');

        // Cell with a. - no borders
        $cellA = $table2->addCell(600, [
            'borderTopSize' => 6,
            'borderBottomSize' => 0,
            'borderLeftSize' => 0,
            'borderRightSize' => 0,
            'borderTopColor' => '000000',
            'borderBottomColor' => 'FFFFFF',
            'borderLeftColor' => 'FFFFFF',
            'borderRightColor' => 'FFFFFF',
        ]);
        $cellA->addText('a.', [], ['alignment' => Jc::CENTER]);

        // Value cell for a. - remove bottom border
        $cellValueA = $table2->addCell(4900, [
            'borderTopSize' => 6,
            'borderTopColor' => '000000',
            'borderBottomSize' => 0,
            'borderBottomColor' => 'FFFFFF',
            'borderLeftSize' => 6,
            'borderLeftColor' => '000000',
            'borderRightSize' => 6,
            'borderRightColor' => '000000',
        ]);
        $cellValueA->addText($activityEvaluationModel->undersigned_parties_from_partner);
        $cellValueA->addText($activityEvaluationModel->partner_position);


        $table2->addRow(10);
        $table2->addCell(600, ['vMerge' => 'continue']);
        $table2->addCell(2900, ['vMerge' => 'continue']);

        $cellB = $table2->addCell(600, [
            'borderTopSize' => 0,
            'borderBottomSize' => 0,
            'borderLeftSize' => 0,
            'borderRightSize' => 0,
            'borderTopColor' => 'FFFFFF',
            'borderBottomColor' => 'FFFFFF',
            'borderLeftColor' => 'FFFFFF',
            'borderRightColor' => 'FFFFFF',
        ]);
        $cellB->addText('b.', [], ['alignment' => Jc::CENTER]);

        $cellValueB = $table2->addCell(4900, [
            'borderTopSize' => 0,
            'borderTopColor' => 'FFFFFF',
            'borderBottomSize' => 6,
            'borderBottomColor' => '000000',
            'borderLeftSize' => 6,
            'borderLeftColor' => '000000',
            'borderRightSize' => 6,
            'borderRightColor' => '000000',
        ]);
        $cellValueB->addText($activityEvaluationModel->undersigned_parties_from_university);
        $cellValueB->addText($activityEvaluationModel->university_position);

        /* ROW 2 */
        $table2->addRow(800);
        $table2->addCell(600)->addText('2.');
        $table2->addCell(2900)->addText('Ruang Lingkup');
        $table2->addCell(600, $noBorderStyle)->addText(':', [], ['alignment' => Jc::CENTER]);
        $table2->addCell(4900)->addText($activityEvaluationModel->cooperation_scope);


        /* ROW 3 */
        $table2->addRow(10);
        $table2->addCell(600)->addText('3.');
        $table2->addCell(2900)->addText('Nilai Kerjasama');
        $table2->addCell(600, $noBorderStyle)->addText(':', [], ['alignment' => Jc::CENTER]);
        $table2->addCell(4900)->addText($this->utilService->formatCurrency($activityEvaluationModel->cooperative_value));


        /* ROW 4 */
        $table2->addRow(10);
        $table2->addCell(600)->addText('4.');
        $table2->addCell(2900)->addText('Laporan');
        $table2->addCell(600, $noBorderStyle)->addText(':', [], ['alignment' => Jc::CENTER]);
        $table2->addCell(4900)->addText('Terlampir');


        $section->addPageBreak();
        $section->addText('Review', ['bold' => true]);

        $reviewTable = $section->addTable('FormTable');
        $reviewTable->addRow(1500);
        $reviewCell = $reviewTable->addCell(9000);
        $reviewCell->addText('Ketepatan Penyelesaian:' . ' ' . $this->utilService->getRatingText($activityEvaluationModel->reviews['completion_accuracy']));
        $reviewCell->addText('Ketepatan Pembayaran:' .  ' ' . $this->utilService->getRatingText($activityEvaluationModel->reviews['payment_accuracy']));
        $reviewCell->addText('Komunikasi dan Koordinasi:' . ' '  . $this->utilService->getRatingText($activityEvaluationModel->reviews['coordination_communication']));
        $reviewCell->addText('Kualitas Pengerjaan:' . ' ' .  $this->utilService->getRatingText($activityEvaluationModel->reviews['deliverable_quality']));


        $section->addTextBreak(1);
        $section->addText('Saran', ['bold' => true]);

        $suggestionTable = $section->addTable('FormTable');
        $suggestionTable->addRow(1500);
        $suggestionTable->addCell(9000)->addText($activityEvaluationModel->suggestions);


        $section->addTextBreak(1);
        $section->addText('Jakarta' . ', ' . Carbon::today('Asia/Jakarta')->locale('id')->translatedFormat('d F Y'));
        $section->addTextBreak(1);


        $signatures = [];
        $reviewer = $activityEvaluationModel->evaluator['reviewer'];
        foreach ($reviewer as $reviewer) {
            $signatures[] = [
                'name' => $reviewer['name'],
                'position' => $reviewer['occupation'],
            ];
        }
        $approver = $activityEvaluationModel->evaluator['approver'];
        foreach ($approver as $approver) {
            $signatures[] = [
                'name' => $approver['name'],
                'position' => $approver['occupation'],
            ];
        }

        $signatureTable = $section->addTable();
        $signatureTable->addRow();
        $signatureTable->addCell(3000)->addText('Mengetahui');
        $signatureTable->addCell(3000)->addText('Menyetujui');
        $signatureTable->addCell(3000)->addText('');

        $signatureTable->addRow(1800);
        foreach ($signatures as $sig) {
            $signatureTable->addCell(3000)->addText($sig['position']);
        }

        $signatureTable->addRow(1800);
        foreach ($signatures as $sig) {
            $signatureTable->addCell(3000)->addText($sig['name']);
        }

        $section->addPageBreak();
        $section->addText('LAMPIRAN', ['bold' => true], ['alignment' => \PhpOffice\PhpWord\SimpleType\Jc::CENTER]);
        $section->addTextBreak(1);
        foreach ($activityEvaluationModel->documents as $document) {
            $section->addLink(config('app.url') . $document->url, $document->name, [
                'color' => '0000FF',
                'underline' => 'thick',
            ]);
            $section->addTextBreak(1);
        }

        return response()->streamDownload(
            function () use ($phpWord) {
                $writer = IOFactory::createWriter($phpWord, 'Word2007');
                $writer->save('php://output');
            },
            'Laporan Kegiatan.docx',
            [
                'Content-Type' =>
                'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            ]
        );
    }
}
