<?php

namespace App\Http\Controllers;

use App\DTO\Request\AddPartnerDTO;
use App\DTO\Request\AddPICDTO;
use App\DTO\Request\AddStaffDTO;
use App\DTO\Request\UpdateUserDTO;
use App\Exports\PartnerRatingExport;
use App\Models\CooperativeContract;
use App\Models\ProposalSubmission;
use App\Models\User;
use App\Services\PartnerService;
use App\Services\UserService;
use App\Services\UtilService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Maatwebsite\Excel\Facades\Excel;

class UserController extends Controller
{

    public function __construct(
        private readonly UserService $userService,
        private readonly PartnerService $partnerService,
        private readonly UtilService $utilService
    ) {}

    public function getUsers(Request $request)
    {
        $loggedInUser = auth()->guard('web')->user();
        $userTab = 'staff';

        if ($loggedInUser->roles[0]->name === 'approver' || $loggedInUser->roles[0]->name === 'supervisor') {
            $userTab = 'mitra';
        }

        $users = $this->userService->getUsers($request, $loggedInUser->roles[0]->name);
        return Inertia::render('actor/index', [
            'userTab' => $request->tab ?? $userTab,
            'users' => fn() => $users
        ]);
    }

    public function getUserByID(Request $request)
    {
        $user_detail = $this->userService->getUserByID($request->id);
        return Inertia::render('actor/detail', ['user_detail' => fn() => $user_detail]);
    }

    public function getPartnerPageCreation(Request $request)
    {
        return Inertia::render('actor/partner-creation');
    }

    public function getCreateStaffPage()
    {
        return Inertia::render('actor/create-staff');
    }

    public function createStaff(Request $request)
    {
        $validRequest = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|unique:users',
            'phone_number' => 'required|string|regex:/^[0-9]+$/|min:10|max:15',
            'occupation' => 'required|string',
            'gender' => 'nullable|string',
            'birthdate' => 'nullable|string',
            'role' => 'required|string',
        ]);

        $requestPayloadDTO = AddStaffDTO::fromRequest($validRequest);
        $this->userService->createStaff($requestPayloadDTO);
        return to_route('users', ['tab' => 'staff']);
    }

    public function createPartner(Request $request)
    {
        $validRequest = $request->validate([
            'category' => 'required',
            'name' => 'required',
            'address' => 'required',
            'pic_name' => 'required',
            'pic_occupation' => 'required',
            'email' => 'required|email|unique:users',
            'pic_phone_number' => 'required|string|regex:/^[0-9]+$/|min:10|max:15',
            'partner_logo' => 'nullable|image|max:10240',
        ]);

        if (array_key_exists('partner_logo', $validRequest)) {
            $validRequest['partner_logo'] = [
                'name' => $validRequest['partner_logo']->getClientOriginalName(),
                'mime_type' => $validRequest['partner_logo']->getClientMimeType(),
                'size' => $validRequest['partner_logo']->getSize(),
                'url' => $this->utilService->saveDocument($validRequest['partner_logo'], 'partner-logo')
            ];
        }
        $requestPayloadDTO = AddPartnerDTO::fromRequest($validRequest);
        $this->partnerService->addPartner($requestPayloadDTO);
        return to_route('users', ['tab' => 'mitra']);
    }

    public function getPartnerByID(Request $request)
    {
        $partner = $this->partnerService->getPartnerByID($request->id);
        return Inertia::render('actor/partner-detail', ['partner' => fn() => $partner]);
    }

    public function updateUser(Request $request)
    {
        $validatedRequest = $request->validate([
            'app_id' => 'required|string',
            'name' => 'required|string',
            'phone_number' => 'required|string',
            'occupation' => 'required|string',
            'gender' => 'nullable|string',
            'birthdate' => 'nullable|string',
            'role' => 'required|string',
        ]);

        $validRole = null;
        if ($validatedRequest['role'] === 'Supervisor') {
            $validRole = 'supervisor';
        }
        if ($validatedRequest['role'] === 'Admin') {
            $validRole = 'admin';
        }
        if ($validatedRequest['role'] === 'Approver') {
            $validRole = 'approver';
        }

        $validatedRequest['role'] = $validRole;

        $requestPayloadDTO = UpdateUserDTO::fromRequest($validatedRequest);
        $this->userService->updateUser($requestPayloadDTO);
    }

    public function downloadPartnerRating()
    {
        return Excel::download(new PartnerRatingExport, 'nilai-mitra.xlsx');
    }

    public function getProfileByID()
    {
        $loggedinUser = auth()->guard('web')->user();
        if ($loggedinUser->partner === null) {
            $profile = $this->userService->getUserByID($loggedinUser->app_id);
        }
        if ($loggedinUser->partner !== null) {
            $profile = $this->userService->getProfilPartnerByID();
        }
        return Inertia::render('actor/profile', [
            'profile' => fn() => $profile,
        ]);
    }

    public function updatePartner(Request $request)
    {
        // base data
        $validRequest = $request->validate([
            'category' => 'required',
            'name' => 'required',
            'address' => 'required',
            'pic_name' => 'required',
            'pic_occupation' => 'required',
            'pic_phone_number' => 'required|string|regex:/^[0-9]+$/|min:10|max:15',
            'partner_logo' => 'nullable',
            'attachments' => 'nullable|array',
        ]);


        if ($request->get('category') === 'Individu') {
            $is_valid = $request->validate(
                [
                    'nik' => 'required|min:16|max:20',
                ],
                [
                    'nik.required' => 'Silahkan isi',
                    'nik.min' => 'Nomor NIK minimal 16 karakter',
                    'nik.max' => 'Nomor NIK maksimal 20 karakter',
                ]
            );
            if ($is_valid) {
                $validRequest['nik'] = $request->nik;
                $validRequest['dasar_bertindak'] = $request->dasar_bertindak;
            }
        }

        if ($request->get('category') === 'PT (Perseroan Terbatas)') {
            $is_valid = $request->validate(
                [
                    'nama_direktur_atau_pejabat' => 'required',
                    'nama_notaris_akta_pendirian' => 'required',
                    'kedudukan_pendirian' => 'required',
                    'nomor_akta_pendirian'    => 'required',
                    'tanggal_akta_pendirian' => 'required',
                    'nomor_sk_ahu' => 'required',
                    'tanggal_sk_ahu' => 'required',
                    'pejabat_bertindak' => 'required',
                ]
            );
            if ($is_valid) {
                $validRequest['nama_direktur_atau_pejabat'] = $request->nama_direktur_atau_pejabat;
                $validRequest['dasar_kewenangan_bertindak'] = $request->dasar_kewenangan_bertindak;
                $validRequest['nama_notaris_akta_pendirian'] = $request->nama_notaris_akta_pendirian;
                $validRequest['kedudukan_pendirian'] = $request->kedudukan_pendirian;
                $validRequest['nomor_akta_pendirian'] = $request->nomor_akta_pendirian;
                $validRequest['tanggal_akta_pendirian'] = $request->tanggal_akta_pendirian;
                $validRequest['nomor_sk_ahu'] = $request->nomor_sk_ahu;
                $validRequest['tanggal_sk_ahu'] = $request->tanggal_sk_ahu;
                $validRequest['nama_notaris_akta_perubahan'] = $request->nama_notaris_akta_perubahan;
                $validRequest['kedudukan_perubahan'] = $request->kedudukan_perubahan;
                $validRequest['nomor_akta_perubahan'] = $request->nomor_akta_perubahan;
                $validRequest['tanggal_akta_perubahan'] = $request->tanggal_akta_perubahan;
                $validRequest['nomor_sk_ahu_pengesahan'] = $request->nomor_sk_ahu_pengesahan;
                $validRequest['tanggal_sk_ahu_pengesahan'] = $request->tanggal_sk_ahu_pengesahan;
                $validRequest['pejabat_bertindak'] = $request->pejabat_bertindak;
            }
        }

        if ($request->get('category') === 'Universitas/Perguruan Tinggi') {
            $is_valid = $request->validate(
                [
                    'nama_institusi' => 'required',
                    'nama_pejabat' => 'required',
                    'dasar_kewenangan_bertindak' => 'required',
                    'dasar_hukum_pendirian' => 'required',
                ]
            );
            if ($is_valid) {
                $validRequest['nama_institusi'] = $request->nama_institusi;
                $validRequest['nama_pejabat'] = $request->nama_pejabat;
                $validRequest['dasar_kewenangan_bertindak'] = $request->dasar_kewenangan_bertindak;
                $validRequest['dasar_hukum_pendirian'] = $request->dasar_hukum_pendirian;
            }
        }

        if ($request->get('category') === 'Kementerian/Lembaga Pemerintah') {
            $is_valid = $request->validate(
                [
                    'nama_institusi' => 'required',
                    'nama_pejabat_penandatangan' => 'required',
                    'dasar_kewenangan_bertindak' => 'required',
                ]
            );
            if ($is_valid) {
                $validRequest['nama_institusi'] = $request->nama_institusi;
                $validRequest['nama_pejabat_penandatangan'] = $request->nama_pejabat_penandatangan;
                $validRequest['dasar_kewenangan_bertindak'] = $request->dasar_kewenangan_bertindak;
                $validRequest['dasar_pembentukan_kl'] = $request->dasar_pembentukan_kl;
            }
        }

        if ($request->get('category') === 'Yayasan') {
            $is_valid = $request->validate(
                [
                    'nama_yayasan' => 'required',
                    'nama_pengurus_yayasan' => 'required',
                    'nomor_akta_pendirian' => 'required',
                    'tanggal_akta_pendirian' => 'required',
                    'nomor_sk_ahu_pengesahan' => 'required',
                    'tanggal_sk_ahu_pengesahan' => 'required',
                ]
            );
            if ($is_valid) {
                $validRequest['nama_yayasan'] = $request->nama_yayasan;
                $validRequest['nama_pengurus_yayasan'] = $request->nama_pengurus_yayasan;
                $validRequest['nomor_akta_pendirian'] = $request->nomor_akta_pendirian;
                $validRequest['tanggal_akta_pendirian'] = $request->tanggal_akta_pendirian;
                $validRequest['nomor_sk_ahu_pengesahan'] = $request->nomor_sk_ahu_pengesahan;
                $validRequest['tanggal_sk_ahu_pengesahan'] = $request->tanggal_sk_ahu_pengesahan;
                $validRequest['nomor_akta_perubahan'] = $request->nomor_akta_perubahan;
                $validRequest['tanggal_akta_perubahan'] = $request->tanggal_akta_perubahan;
            }
        }

        if ($request->get('category') === 'NGO/BUMN/Asing') {
            $is_valid = $request->validate(
                [
                    'nama_pejabat_penandatangan' => 'required',
                ]
            );
            if ($is_valid) {
                $validRequest['nama_pejabat_penandatangan'] = $request->nama_pejabat_penandatangan;
            }
        }

        if (array_key_exists('partner_logo', $validRequest) && gettype($validRequest['partner_logo']) !== 'string') {
            $validRequest['partner_logo'] = [
                'name' => $validRequest['partner_logo']->getClientOriginalName(),
                'mime_type' => $validRequest['partner_logo']->getClientMimeType(),
                'size' => $validRequest['partner_logo']->getSize(),
                'url' => $this->utilService->saveDocument($validRequest['partner_logo'], 'partner-logo')
            ];
        }

        if (array_key_exists('attachments', $validRequest)) {
            if ($validRequest['attachments']) {
                $attachments = [];
                foreach ($validRequest['attachments'] as $attachment) {
                    $existing_attachment = gettype($attachment['file']) === 'array';
                    if (!$existing_attachment) {
                        $attachments[] = [
                            'name' => $attachment["file"]->getClientOriginalName(),
                            'mime_type' => $attachment["file"]->getClientMimeType(),
                            'size' => $attachment["file"]->getSize(),
                            'url' => $this->utilService->saveDocument($attachment["file"], 'partner-document')
                        ];
                    } else {
                        $attachments[] = [
                            'name' => $attachment['name'],
                            'mime_type' => $attachment['mime_type'],
                            'size' => $attachment['size'],
                            'url' => $attachment['url'],
                        ];
                    }
                }
                $validRequest['attachments'] = $attachments;
            }
        }

        $updated_partner = $this->userService->updatePartner($validRequest);
        return Inertia::render('actor/profile', [
            'profile' => fn() => $updated_partner,
        ]);
    }

    public function addPartnerPIC(Request $request)
    {
        $validRequest = $request->validate([
            'partner_id' => 'required',
            'name' => 'required',
            'email' => 'required|email|unique:users',
            'occupation' => 'required',
            'phone_number' => 'required|string|regex:/^[0-9]+$/|min:10|max:15',
        ]);

        $requestPayloadDTO = AddPICDTO::fromRequest($validRequest);
        $this->partnerService->addPIC($requestPayloadDTO);
    }

    public function deleteUser(string $id)
    {
        $staff = User::whereCuid($id)->first();
        $userRole = $staff->roles[0]->name;
        $ongoingProposalSubmissionAccount = $staff->proposalSubmissions->whereIn('latest_status', ['Menunggu Persetujuan', 'Revisi'])->count();
        $ongoinProposalSubmissionApproval = ProposalSubmission::with('approvals')->whereHas('approvals', function ($query) use ($staff) {
            $query->where('approver_email', '=', $staff->email);
        })->count();

        $ongoingContractAccount = $staff->cooperativeContracts->whereIn('latest_status', ['Review', 'Proses Finalisasi', 'Aktif'])->count();
        $ongoingContractApproval = CooperativeContract::with('approvals')->whereHas('approvals', function ($query) use ($staff) {
            $query->where('approver_email', '=', $staff->email);
        })->count();

        $ongoingActivityAccount = $staff->activityAccounts->whereIn('status', ['Belum Dimulai', 'Berlangsung'])->count();

        if ($userRole === 'approver' || $userRole === 'inisiator_eksekutor' || $userRole === 'eksekutor') {
            if ($ongoingProposalSubmissionAccount > 0 && $ongoinProposalSubmissionApproval > 0) {
                return back()->withErrors([
                    'message' => 'Tidak dapat menghapus staff, staff masih berada di dalam proses usulan kontrak'
                ]);
            }
            if ($ongoingContractAccount > 0 && $ongoingContractApproval > 0) {
                return back()->withErrors([
                    'message' => 'Tidak dapat menghapus staff, staff masih berada di dalam proses kontrak'
                ]);
            }
            if ($ongoingActivityAccount > 0) {
                return back()->withErrors([
                    'message' => 'Tidak dapat menghapus staff, staff masih berada di dalam proses aktivitas'
                ]);
            }
        }

        $this->partnerService->deleteUser($id);
        return to_route('users');
    }

    public function deletePartnerPIC(string $id, ?string $partner_id)
    {
        $pic = User::whereCuid($id)->first();
        $ongoingProposalSubmissionAccount = $pic->proposalSubmissions->whereIn('latest_status', ['Menunggu Persetujuan', 'Revisi'])->count();
        $ongoinProposalSubmissionApproval = ProposalSubmission::with('approvals')->whereHas('approvals', function ($query) use ($pic) {
            $query->where('approver_email', '=', $pic->email);
        })->count();

        $ongoingContractAccount = $pic->cooperativeContracts->whereIn('latest_status', ['Review', 'Proses Finalisasi', 'Aktif'])->count();
        $ongoingContractApproval = CooperativeContract::with('approvals')->whereHas('approvals', function ($query) use ($pic) {
            $query->where('approver_email', '=', $pic->email);
        })->count();

        $ongoingActivityAccount = $pic->activityAccounts->whereIn('status', ['Belum Dimulai', 'Berlangsung'])->count();

        if ($ongoingProposalSubmissionAccount > 0 && $ongoinProposalSubmissionApproval > 0) {
            return back()->withErrors([
                'message' => 'Tidak dapat menghapus PIC Mitra, staff masih berada di dalam proses usulan kontrak'
            ]);
        }
        if ($ongoingContractAccount > 0 && $ongoingContractApproval > 0) {
            return back()->withErrors([
                'message' => 'Tidak dapat menghapus PIC Mitra, staff masih berada di dalam proses kontrak'
            ]);
        }
        if ($ongoingActivityAccount > 0) {
            return back()->withErrors([
                'message' => 'Tidak dapat menghapus PIC Mitra, staff masih berada di dalam proses aktivitas'
            ]);
        }

        return $this->partnerService->deleteUser($id, $partner_id);
    }
}
