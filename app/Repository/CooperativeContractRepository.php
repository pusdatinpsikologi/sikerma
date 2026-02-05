<?php

namespace App\Repository;

use App\DTO\Request\CreateCooperativeContractDTO;
use App\DTO\Request\FinalizeContractDocumentDTO;
use App\DTO\Request\ReviewContractDocumentDTO;
use App\DTO\Request\UploadDraftContractDTO;
use App\Models\Activity;
use App\Models\ContractPaymentTerm;
use App\Models\CooperativeContract;
use App\Models\CooperativeContractApproval;
use App\Models\CooperativeContractDocument;
use App\Models\Notification;
use App\Models\ProposalSubmission;
use App\Models\User;
use App\Services\UtilService;
use Carbon\Carbon;
use Illuminate\Http\Request;

class CooperativeContractRepository
{
    public function __construct(private readonly UtilService $utils) {}

    public function insertCooperativeContract(CreateCooperativeContractDTO $dto)
    {
        $loggedInUser = auth()->guard('web')->user();
        $approvedProposal = ProposalSubmission::whereCuid($dto->approved_proposal_id)->first();
        $userRole = $loggedInUser->roles->first()?->name;

        //check if proposal already has cooperative contract, dont create if exists
        if ($approvedProposal->cooperativeContract !== null) {
            return;
        }

        $newCooperativeContract = CooperativeContract::create([
            'code'  => $this->utils->generateUniqueCode(),
            'cooperation_area' => $dto->cooperation_area,
            'cooperation_activity' => $dto->cooperation_activity,
            'finalization_deadline' => $dto->finalization_deadline,
            'cooperation_name' => $dto->cooperation_name,
            'cooperation_scope' => $dto->cooperation_scope,
            'cooperation_period_in_numeric' => $dto->cooperation_period_in_numeric,
            'cooperation_period_in_text' => $dto->cooperation_period_in_text,
            'start_date' => $dto->start_contract,
            'end_date' => $dto->end_contract,
            'undersigned_parties_from_university' => $dto->undersigned_parties_from_university,
            'university_position' => $dto->university_position,
            'undersigned_parties_from_partner' => $dto->undersigned_parties_from_partner,
            'partner_position' => $dto->partner_position,
            'latest_draft_contract' => $dto->draft_contract['url'],
            'contract_type' => $dto->contract_type,
            'funding_type' => $dto->funding_type,
            'cooperation_value' => $dto->cooperation_value,
            'created_by' => $loggedInUser->email,
        ]);

        // linked to proposal submission
        $newCooperativeContract->proposalSubmission()->associate($approvedProposal->id);
        $newCooperativeContract->save();


        $initiator_from_proposal = $approvedProposal->users()->wherePivot('status', 'original initiator')->first();
        // first store for the initiator from proposal,
        $newCooperativeContract->users()->attach(
            $initiator_from_proposal->id,
            [
                'status' => 'original initiator',
                'created_by' => $loggedInUser->email,
            ]
        );

        // if the partners is another person with initiator
        if (!empty($dto->partners)) {
            foreach ($dto->partners as $partner) {
                $partnerAccount = User::whereCuid($partner['app_id'])->first();
                $newCooperativeContract->users()->attach(
                    $partnerAccount->id,
                    [
                        'status' => 'executor from original initiator',
                        'created_by' => $loggedInUser->email,
                    ]
                );
            }
        }

        // then create approval log
        $firstApproval = CooperativeContractApproval::create([
            'created_by' => $loggedInUser->email,
        ]);
        $firstApproval->cooperativeContract()->associate($newCooperativeContract->id);
        $firstApproval->save();

        // added draft contract
        $firstDraftContract = CooperativeContractDocument::create([
            'version_name' => $dto->draft_contract['version_name'],
            'name' => $dto->draft_contract['name'],
            'mime_type' => $dto->draft_contract['mime_type'],
            'size' => $dto->draft_contract['size'],
            'url' => $dto->draft_contract['url'],
            'url_preview' => $dto->draft_contract['url_preview'],
            'created_by' => $loggedInUser->email,
        ]);
        $firstDraftContract->cooperativeContract()->associate($newCooperativeContract->id);
        $firstDraftContract->save();

        // then store the payment terms
        if ($dto->cooperation_value !== null) {
            foreach ($dto->payment_terms as $index => $paymentTerm) {
                $newPaymentTerm = ContractPaymentTerm::create([
                    'code' => $this->utils->generateUniqueCode(),
                    'name' => 'Termin ' . ($index + 1),
                    'amount' => $paymentTerm['amount'],
                    'due_date' => $paymentTerm['due_date'],
                    'created_by' => $loggedInUser->email,
                ]);
                $newPaymentTerm->cooperativeContract()->associate($newCooperativeContract->id);
                $newPaymentTerm->save();
            }
        }

        if ($userRole === 'approver') {
            // create notification
            $notification = Notification::create([
                'type' => 'Proses Usulan ke Kontrak',
                'title' => '<b>Proses Usulan ke Kontrak</b>',
                'body' => "Kontrak kerja sama baru saja dibuat. Tim SIKERMA telah memproses kontrak untuk Usulan <b>$approvedProposal->cooperation_name</b> dengan ID Pengajuan <b>$approvedProposal->code</b>.",
                'created_by' => $loggedInUser->email,
            ]);

            if ($loggedInUser->id === $initiator_from_proposal->id) {
                $executor = $newCooperativeContract->users()->wherePivot('status', 'executor from original initiator')->get()->all();
                $executorIds = array_map(function ($executor) {
                    return $executor->id;
                }, $executor);
                $notification->users()->attach($executorIds, ['created_by' => $loggedInUser->email]); // send notif to executor
            } else {
                $notification->users()->attach([$initiator_from_proposal->id], ['created_by' => $loggedInUser->email]); // send notif to initiator
            }
            $notification->save();
        }

        if ($userRole === 'inisiator_eksekutor') {
            // create notification
            $notification = Notification::create([
                'type' => 'Proses Usulan ke Kontrak',
                'title' => '<b>Proses Usulan ke Kontrak</b>',
                'body' => "Kontrak kerja sama baru saja dibuat. <b>$loggedInUser->name</b> telah memproses kontrak untuk Usulan <b>$approvedProposal->cooperation_name</b> dengan ID Pengajuan <b>$approvedProposal->code</b>.",
                'created_by' => $loggedInUser->email,
            ]);
            $approvers = User::whereHas('roles', function ($query) {
                $query->where('name', 'approver');
            })->get()->all();
            foreach ($approvers as $approver) {
                $notification->users()->attach([$approver->id], ['created_by' => $loggedInUser->email]); // send notif to approver
                $notification->save();
            }
        }

        // finally, return the new cooperative contract
        return $newCooperativeContract;
    }

    public function getAllCooperativeContract(Request $request): array
    {
        $loggedInUser =  auth()->guard('web')->user();
        $role = $loggedInUser->roles->first()->name;

        return CooperativeContract::with(['users'])
            ->select([
                'id',
                'app_id',
                'code',
                'reference_number',
                'cooperation_name',
                'cooperation_area',
                'cooperation_value',
                'finalization_deadline',
                'updated_by',
                'latest_status',
                'updated_at'
            ])
            ->when($role, function ($query) use ($role) {
                if ($role === 'inisiator_eksekutor' || $role === 'eksekutorr') {
                    $query->whereHas('users', function ($query) {
                        $query->where('users.id', auth()->guard('web')->user()->id);
                    });
                }
            })
            ->when($request, function ($query) use ($request) {
                if ($request->search) {
                    $query->where('cooperation_name', 'ILIKE', '%' . $request->search . '%');
                }
                if ($request->filter && $request->filter !== 'Semua Status') {
                    $query->where('latest_status', $request->filter);
                }
            })
            ->orderBy('created_at', 'desc')
            ->get()
            ->all();
    }

    public function getCooperativeContractForReview(string $app_id): CooperativeContract
    {
        return CooperativeContract::with(['users', 'documents'])
            ->whereCuid($app_id)
            ->select('id', 'app_id', 'code', 'cooperation_name', 'finalization_deadline')
            ->first();
    }

    public function reviewCooperativeContract(ReviewContractDocumentDTO $request): CooperativeContract
    {
        // approver only
        $loggedInUser = auth()->guard('web')->user();

        // set final document
        $cooperativeContract = CooperativeContract::whereCuid($request->cooperative_contract_id)->first();
        $updatedContractDocument = CooperativeContractDocument::whereCuid($request->document_id)->first();
        $updatedContractDocument->status = 'Final';
        $updatedContractDocument->notes = $request->notes;
        $updatedContractDocument->updated_by = $loggedInUser->email;
        $updatedContractDocument->save();

        // update cooperative contract status
        $updatedCooperativeContract = CooperativeContract::whereId($cooperativeContract->id)->first();
        $updatedCooperativeContract->latest_status = $updatedContractDocument->status;
        $updatedCooperativeContract->latest_draft_contract = $updatedContractDocument->url;
        $updatedCooperativeContract->updated_by = $loggedInUser->email;
        $updatedCooperativeContract->save();

        // then create approval log
        $approval = CooperativeContractApproval::create([
            'approver_email' => $loggedInUser->email,
            'status' => 'Proses Finalisasi',
            'approver_id' => $loggedInUser->id,
            'created_by' => $loggedInUser->email,
        ]);
        $approval->cooperativeContract()->associate($updatedCooperativeContract->id);
        $approval->save();

        // create notification
        $notification = Notification::create([
            'type' => 'Dokumen Kontrak telah Difinalisasi',
            'title' => '<b>Dokumen Kontrak telah Difinalisasi</b>',
            'body' => "Kontrak <b>$cooperativeContract->cooperation_name</b> dengan ID Perjanjian <b>$cooperativeContract->code</b> telah difinalisasi oleh Tim SIKERMA.",
            'created_by' => $loggedInUser->email,
        ]);
        $executor = $cooperativeContract->users()->wherePivot('status', 'executor from original initiator')->first();
        $notification->users()->attach([$executor->id], ['created_by' => $loggedInUser->email]); // send notif to executor
        $notification->save();

        return $updatedCooperativeContract;
    }

    public function getContractPreview(string $app_id): CooperativeContract
    {
        return CooperativeContract::with(['users', 'documents', 'paymentTerms'])
            ->where('app_id', $app_id)
            ->select(
                'id',
                'app_id',
                'proposal_submission_id',
                'reference_number',
                'created_at',
                'latest_status',
                'cooperation_area',
                'cooperation_activity',
                'cooperation_name',
                'cooperation_scope',
                'cooperation_period_in_numeric',
                'cooperation_period_in_text',
                'funding_type',
                'cooperation_value',
                'start_date',
                'end_date',
                'undersigned_parties_from_university',
                'university_position',
                'undersigned_parties_from_partner',
                'partner_position',
                'implementer',
                'pic_implementer',
            )
            ->first();
    }

    public function getCooperativeContractForFinalization(string $app_id): CooperativeContract
    {
        $loggedInUser = auth()->guard('web')->user();
        $userRole = $loggedInUser->roles->first()?->name;
        return CooperativeContract::with(['users', 'documents'])
            ->whereCuid($app_id)
            ->when($userRole != 'approver' && $userRole != 'admin', function ($query) use ($loggedInUser) {
                $query->whereHas('users', function ($query) use ($loggedInUser) {
                    $query->where('cooperative_contract_accounts.user_id', $loggedInUser->id);
                });
            })
            ->select(
                'id',
                'app_id',
                'code',
                'cooperation_name',
                'latest_draft_contract',
                'reference_number',
                'cooperation_period_in_numeric',
                'cooperation_period_in_text',
                'start_date',
                'end_date',
                'undersigned_parties_from_university',
                'university_position',
                'undersigned_parties_from_partner',
                'partner_position',
                'funding_type',
                'cooperation_value',
                'latest_status',
                'finalization_deadline'
            )
            ->first();
    }

    public function finalizeCooperativeContract(FinalizeContractDocumentDTO $dto): CooperativeContract
    {
        $loggedInUser = auth()->guard('web')->user();
        $cooperativeContract = CooperativeContract::where('app_id', $dto->app_id)->first();
        $initiator = $cooperativeContract->users()->wherePivot('status', 'original initiator')->first();
        $partners = $cooperativeContract->users()->wherePivot('status', 'executor from original initiator');
        $firstPartners = $partners->first();

        // make another final document
        $existingFinalContractDocument = CooperativeContractDocument::where('cooperative_contract_id', $cooperativeContract->id)->where('status', 'Final')->first();
        $existingFinalContractDocument->update(['status' => 'Draft', 'updated_by' => $loggedInUser->email]);
        $updatedContractDocument = CooperativeContractDocument::whereCuid($dto->final_document_version['app_id'])->first();
        $updatedContractDocument->update(['status' => 'Final', 'updated_by' => $loggedInUser->email]);

        // update the cooperative contract
        $cooperativeContract->cooperation_name = $dto->cooperation_name;
        $cooperativeContract->reference_number = $dto->reference_number;
        $cooperativeContract->cooperation_period_in_numeric = $dto->cooperation_period_in_numeric;
        $cooperativeContract->cooperation_period_in_text = $dto->cooperation_period_in_text;
        $cooperativeContract->start_date = $dto->start_contract;
        $cooperativeContract->end_date = $dto->end_contract;
        $cooperativeContract->implementer = $dto->implementer;
        $cooperativeContract->pic_implementer = $dto->pic_implementer;
        $cooperativeContract->undersigned_parties_from_university = $dto->undersigned_parties_from_university;
        $cooperativeContract->university_position = $dto->university_position;
        $cooperativeContract->undersigned_parties_from_partner = $dto->undersigned_parties_from_partner;
        $cooperativeContract->partner_position = $dto->partner_position;
        $cooperativeContract->funding_type = $dto->fund_type;
        $cooperativeContract->cooperation_value = $dto->cooperation_value;
        $cooperativeContract->latest_status = 'Aktif';
        $cooperativeContract->updated_by = $loggedInUser->email;
        $cooperativeContract->save();

        // re-store the payment terms
        $cooperativeContract->paymentTerms()->delete();
        foreach ($dto->payment_terms as $index => $paymentTerm) {
            $newPaymentTerm = ContractPaymentTerm::create([
                'code' => $this->utils->generateUniqueCode(),
                'name' => 'Termin ' . ($index + 1),
                'amount' => $paymentTerm['amount'],
                'due_date' => $paymentTerm['due_date'],
                'created_by' => $loggedInUser->email,
            ]);
            $newPaymentTerm->cooperativeContract()->associate($cooperativeContract->id);
            $newPaymentTerm->save();
        }

        // then create approval log
        $firstApproval = CooperativeContractApproval::create([
            'approver_email' => $loggedInUser->email,
            'status' => 'Active',
            'approver_id' => $loggedInUser->id,
            'created_by' => $loggedInUser->email,
        ]);
        $firstApproval->cooperativeContract()->associate($cooperativeContract->id);
        $firstApproval->save();

        // create notification
        $notification = Notification::create([
            'type' => 'Dokumen Kontrak telah Aktif',
            'title' => '<b>Dokumen Kontrak telah Aktif</b>',
            'body' => "Kontrak <b>$cooperativeContract->cooperation_name</b> dengan ID Perjanjian <b>$cooperativeContract->code</b> telah Aktif dan berlaku untuk kedua pihak. Lanjutkan ke kegiatan kerja sama.",
            'created_by' => $loggedInUser->email,
        ]);
        $executor = $cooperativeContract->users()->wherePivot('status', 'executor from original initiator')->first();
        $notification->users()->attach([$executor->id], ['created_by' => $loggedInUser->email]); // send notif to executor
        $notification->save();

        // then create the activity for the cooperative contract
        $startContractDate = Carbon::parse($dto->start_contract)
            ->setTimezone('Asia/Jakarta');
        $activity = Activity::create([
            'code' => $this->utils->generateUniqueCode(),
            'name' => 'Kegiatan ' . $cooperativeContract->cooperation_name,
            'start_date' => $cooperativeContract->start_date,
            'end_date' => $cooperativeContract->end_date,
            'status' => $startContractDate->isToday() ? 'Berlangsung' : 'Belum Dimulai',
            'created_by' => $loggedInUser->email,
        ]);
        $activity->cooperativeContract()->associate($cooperativeContract->id);
        if ($firstPartners->partner != null) {
            $activity->partner()->associate($firstPartners->partner->id);
        }

        // store the initiator first
        $activity->users()->attach(
            $initiator->id,
            ['status' => 'original initiator']
        );

        // then store the partners
        if (!empty($partners)) {
            foreach ($partners->get()->all() as $partner) {
                $activity->users()->attach(
                    $partner->id,
                    ['status' => 'executor from original initiator']
                );
            }
        }
        $activity->save();
        return $cooperativeContract;
    }

    public function uploadDraftContract(UploadDraftContractDTO $dto, string $contract_id): CooperativeContract
    {
        $loggedInUser = auth()->guard('web')->user();
        $cooperativeContract = CooperativeContract::whereCuid($contract_id)->first();
        $document = CooperativeContractDocument::create([
            'version_name' => $dto->version_name,
            'name' => $dto->file['name'],
            'mime_type' => $dto->file['mime_type'],
            'size' => $dto->file['size'],
            'url' => $dto->file['url'],
            'url_preview' => $dto->file['url_preview'],
            'notes' => $dto->notes,
            'created_by' => $loggedInUser->email,
        ]);
        $document->cooperativeContract()->associate($cooperativeContract->id);
        $document->save();

        if ($loggedInUser->roles()->first()?->name === 'approver') {
            $executor = $cooperativeContract->users()->wherePivot('status', 'executor from original initiator')->first();
            // create notification
            $notification = Notification::create([
                'type' => 'Dokumen Kontrak Baru Diunggah',
                'title' => '<b>Dokumen Kontrak Baru Diunggah</b>',
                'body' => "Periksa dokumen baru. Tim SIKERMA telah mengunggah dokumen baru pada Kontrak <b>$cooperativeContract->cooperation_name</b> dengan ID Perjanjian <b>$cooperativeContract->code</b>.",
                'created_by' => $loggedInUser->email,
            ]);
            $notification->users()->attach([$executor->id], ['created_by' => $loggedInUser->email]); // send notif to executor
            $notification->save();
        } else {
            $receiver = $cooperativeContract->approvals()->first();
            // create notification
            $notification = Notification::create([
                'type' => 'Dokumen Kontrak Baru Diunggah',
                'title' => '<b>Dokumen Kontrak Baru Diunggah</b>',
                'body' => "Periksa dokumen baru. $loggedInUser->name telah mengunggah dokumen baru pada Kontrak <b>$cooperativeContract->cooperation_name</b> dengan ID Perjanjian <b>$cooperativeContract->code</b>.",
                'created_by' => $loggedInUser->email,
            ]);
            $approver = User::where('email', $receiver->approver_email)->first();
            $notification->users()->attach([$approver->id], ['created_by' => $loggedInUser->email]); // send notif to approver
            $notification->save();
        }

        return $cooperativeContract;
    }

    public function removeDraftContract(string $document_id)
    {
        $loggedInUser = auth()->guard('web')->user();
        $cooperativeContractDocument = CooperativeContractDocument::whereCuid($document_id)->first();
        $cooperativeContractDocument->update(['updated_by' => $loggedInUser->email]);
        $cooperativeContractDocument->delete();
        return $cooperativeContractDocument;
    }

    public function cancelContract(string $notes, string $contract_id)
    {
        $approver = auth()->guard('web')->user();
        $cooperativeContract = CooperativeContract::whereCuid($contract_id)->first();

        // create approval log
        $approval = CooperativeContractApproval::create([
            'approver_email' => $approver->email,
            'status' => 'Dibatalkan',
            'notes' => $notes,
            'created_by' => $approver->email,
        ]);
        $approval->cooperativeContract()->associate($cooperativeContract->id);
        $approval->save();

        // create notification
        $notification = Notification::create([
            'type' => 'Dokumen Kontrak Dibatalkan',
            'title' => '<b>Dokumen Kontrak Dibatalkan</b>',
            'body' => "Kontrak <b>$cooperativeContract->cooperation_name</b> dengan ID Perjanjian <b>$cooperativeContract->code</b> telah dibatalkan oleh Tim SIKERMA.",
            'created_by' => $approver->email,
        ]);
        $executor = $cooperativeContract->users()->wherePivot('status', 'executor from original initiator')->first();
        $notification->users()->attach([$executor->id], ['created_by' => $approver->email]); // send notif to executor
        $notification->save();

        // always sync status with proposal
        $cooperativeContract->update(['latest_status' => $approval->status, 'updated_by' => $approver->email]);
        $cooperativeContract->documents()->delete();
        $cooperativeContract->paymentTerms()->delete();
        $cooperativeContract->delete();
        return $cooperativeContract;
    }
}
