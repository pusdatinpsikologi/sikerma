import type { InertiaLinkProps } from "@inertiajs/react";
import type { LucideIcon } from "lucide-react";

export interface AuthToken {
	access: string;
	expires_in: number;
	refresh: string;
}

export interface Auth {
	user: User;
	token: AuthToken;
}

export interface BreadcrumbItem {
	title: string;
	href: string;
}

export interface NavItem {
	title: string;
	href: NonNullable<InertiaLinkProps["href"]>;
	icon?: LucideIcon | null;
	isActive?: boolean;
}

export interface SharedData {
	name: string;
	quote: { message: string; author: string };
	auth: Auth;
	sidebarOpen: boolean;
	[key: string]: unknown;
}

export interface User {
	id: number;
	name: string;
	email: string;
	avatar?: string;
	occupation?: string;
	phone_number?: string;
	email_verified_at: string | null;
	two_factor_enabled?: boolean;
	created_at: string;
	updated_at: string;
	roles: array;
	partner: {
		is_verified: boolean;
	};
	[key: string]: unknown; // This allows for additional properties...
}

export interface CustomSelectboxInterface {
	app_id: string;
	name: string;
	type: string;
}

export interface PartnerList {
	partner_id: string;
	name?: string;
	pic_id?: string;
	pic_name: string;
	pic_occupation: string;
	email: string;
	pic_phone_number: string;
	partner_type?: string;
	partner_name?: string;
}

export interface ProposalSubmission {
	app_id?: string;
	cooperation_area: string;
	cooperation_activity: string;
	submission_response_deadline: Date | undefined;
	cooperation_name: string;
	partner_type: string;
	partner_name: string;
	cooperation_scope: string;
	cooperation_period_in_numeric: string;
	cooperation_period_in_text: string;
	funding_type: string;
	cooperation_value: string | number;
	documents: FileInterface | File | undefined;
	draft_contract: FileInterface | File | undefined;
	contract_type: string;
	attachments: FileInterface[] | undefined;
	partner_id: string | undefined;
	partners: PartnerList[] | undefined;
}

export interface ProposalSubmissionList {
	app_id: string;
	code: string;
	created_at: Date | undefined;
	cooperation_name: string;
	partner_name: string;
	cooperation_area: string;
	cooperation_activity: string;
	submission_response_deadline: Date | undefined;
	latest_status: string;
	approval_pending_count: number;
	approval_revision_count: number;
	approvals: ApprovalLogs[];
	initiator: string;
}

export interface PartnerDetail {
	app_id: string;
	name: string;
	email: string;
	occupation: string;
	phone_number: string;
	partner_type: string;
	partner_name: string;
	is_verified: boolean;
}
export interface InitiatorDetail {
	app_id: string;
	name: string;
	email: string;
	occupation: string;
	phone_number: string;
	type: string;
}

export interface ApprovalLogs {
	app_id: string;
	status: string;
	notes: string;
	created_at: Date;
}

export interface ProposalSubmissionDetail {
	app_id: string;
	code: string;
	created_at: Date | undefined;
	latest_status: string;
	cooperation_area: string;
	cooperation_activity: string;
	submission_response_deadline: Date | undefined;
	cooperation_name: string;
	cooperation_scope: string;
	cooperation_period_in_numeric: string;
	cooperation_period_in_text: string;
	funding_type: string;
	cooperation_value: string | number;
	documents: File | undefined;
	draft_contract: File | undefined;
	attachments: FileInterface[] | undefined;
	contract_type: string;
	partners: PartnerList[] | undefined;
	initiator: InitiatorDetail;
	approval_logs: ApprovalLogs[];
	pending_approvals: ApprovalLogs[];
	revision_approvals: ApprovalLogs[];
	is_have_contract: boolean;
}

export interface ProposalReview {
	proposal_submission_id: string;
	status: string;
	notes: string;
}

export interface ApprovedProposal {
	app_id: string;
	code: string;
	initiator_name: string;
	cooperation_name: string;
	partner_name: string;
	cooperation_area: string;
	cooperation_activity: string;
	finalization_deadline: Date | undefined;
	cooperation_scope: string;
	cooperation_period_in_numeric: string;
	cooperation_period_in_text: string;
	start_contract: Date | undefined;
	end_contract: Date | undefined;
	undersigned_parties_from_university: string;
	university_position: string;
	undersigned_parties_from_partner: string;
	partner_position: string;
	draft_contract: File | undefined;
	contract_type: string;
	funding_type: string;
	cooperation_value: string | number;
	partners:
		| {
				app_id: string;
				name: string;
				email: string;
				partner_name: string;
		  }[]
		| undefined;
}

export interface PaymentTerms {
	app_id: string;
	amount: string;
	due_date: Date | undefined;
}

export interface CooperativeContractForm {
	app_id: string;
	code: string;
	initiator_name: string;
	cooperation_name: string;
	partner_name: string;
	cooperation_area: string;
	cooperation_activity: string;
	finalization_deadline: Date | undefined;
	cooperation_scope: string;
	cooperation_period_in_numeric: string;
	cooperation_period_in_text: string;
	start_contract: Date | undefined;
	end_contract: Date | undefined;
	undersigned_parties_from_university: string;
	university_position: string;
	undersigned_parties_from_partner: string;
	partner_position: string;
	draft_contract: File | undefined;
	contract_type: string;
	funding_type: string;
	cooperation_value: string | number;
	partners:
		| {
				app_id: string;
				name: string;
				email: string;
				partner_name: string;
		  }[]
		| undefined;
	payment_terms: PaymentTerms[];
}

export interface CooperativeContractList {
	app_id: string;
	code: string;
	reference_number: string;
	cooperation_name: string;
	cooperation_area: string;
	cooperation_value: string;
	finalization_deadline: Date | undefined;
	updated_by: string;
	latest_status: string;
	created_at: Date | undefined;
	updated_at: Date | undefined;
	partner_name: string;
	cooperation_activity: string;
	submission_response_deadline: Date | undefined;
}

export interface DocumentDetail {
	app_id: string;
	status: string;
	name: string;
	version_name: string;
	url: string;
	url_preview: string;
	notes: string;
	created_at: string;
	created_by?: string;
	email?: string;
}

export interface UploadDraftContract {
	file: File | undefined;
	version_name: string;
	notes: string;
}

export interface ContractPreview {
	app_id: string;
	activity_id: string;
	reference_number: string;
	created_at: Date;
	latest_status: string;
	cooperation_area: string;
	cooperation_activity: string;
	cooperation_name: string;
	cooperation_scope: string;
	cooperation_period_in_numeric: string;
	cooperation_period_in_text: string;
	funding_type: string;
	cooperation_value: number;
	start_date: Date;
	end_date: Date;
	undersigned_parties_from_university: string;
	university_position: string;
	undersigned_parties_from_partner: string;
	partner_position: string;
	implementer: string;
	pic_implementer: string;
	partners: PartnerList[];
	documents: DocumentDetail[];
	payment_terms: PaymentTerm[];
}

export interface CooperativeContractReview {
	app_id: string;
	code: string;
	initiator_name: string;
	initiator_email: string;
	cooperation_name: string;
	partner_name: string;
	finalization_deadline: Date | undefined;
	documents: DocumentDetail[];
}

export interface FinalizedContract {
	app_id: string;
	code: string;
	initiator_name: string;
	initiator_email: string;
	implementer: string;
	pic_implementer: string;
	cooperation_name: string;
	partner_name: string;
	documents: DocumentDetail[];
	final_document_version: DocumentDetail;
	reference_number: string;
	cooperation_period_in_numeric: string;
	cooperation_period_in_text: string;
	finalization_deadline?: Date | undefined;
	start_contract: Date | undefined;
	end_contract: Date | undefined;
	undersigned_parties_from_university: string;
	university_position: string;
	undersigned_parties_from_partner: string;
	partner_position: string;
	partners: PartnerDetail[];
	fund_type: string;
	cooperation_value: string;
	payment_terms: PaymentTerms[];
	latest_status: string;
}

export interface Activity {
	app_id: string;
	code: string;
	name: string;
	start_date: Date | undefined;
	end_date: Date | undefined;
	partner_name: string;
	pic_name: string;
	status: string;
}

export interface Payment {
	app_id: string;
	code: string;
	name: string;
	partner_name: string;
	number_of_terms: {
		app_id: string;
		num_index: number;
		status: string;
	}[];
	next_term: string;
	due_date: Date;
	status: string;
}

export interface ActivityList {
	activities: Activity;
	payments: Payment;
}

export interface FileInterface {
	app_id: string;
	name?: string;
	mime_type?: string;
	size?: number;
	url?: string;
	file?: File | undefined;
}

export interface WorkItem {
	app_id: string;
	name: string;
	status: string;
	updated_at: Date | undefined;
	attachment: File | undefined;
}

export interface WorkList {
	app_id: string;
	name: string;
	status: string;
	updated_at: Date | string | undefined;
	attachments: FileInterface[] | undefined;
}

export interface PaymentTerm {
	app_id: string;
	name: string;
	amount: number;
	due_date: Date | undefined;
	status: string;
	proof_of_payment: string;
	payment_date: Date | undefined;
}

export interface ListActivityForDashboard {
	app_id: string;
	name: string;
	start_date: Date | undefined;
	end_date: Date | undefined;
	partner_name: string;
	percentage: string;
}

export interface ActivityDetail {
	app_id: string;
	code: string;
	name: string;
	contract_id: string;
	reference_number: string;
	partner_name: string;
	period_in_numeric: string;
	period_in_text: string;
	partner_type: string;
	cooperative_area: string;
	cooperation_scope: string;
	cooperative_activity: string;
	cooperative_value: number;
	start_date: Date;
	end_date: Date;
	status: string;
	paymentTerms: PaymentTerm[];
	implementation_results: string;
	remaining_payment: number;
	undersigned_parties_from_university: string;
	university_position: string;
	undersigned_parties_from_partner: string;
	partner_position: string;
	implementer: string;
	pic_implementer: string;
	list_of_pic: PartnerPic[];
	documents: FileInterface[];
	work_lists: WorkList[];
	work_list_total: number;
	work_list_pending: number;
	work_list_done: number;
}

export interface ActivityEvaluation {
	app_id: string;
	code: string;
	name: string;
	start_date: Date;
	end_date: Date;
	partner_name: string;
	pic_name: string;
	status: string;
	result: number;
	cooperation_area: string;
	cooperation_activity: string;
}

export interface ActivityEvaluationDetail {
	app_id: string;
	evaluation_id: string;
	code: string;
	name: string;
	partner_name: string;
	cooperative_area: string;
	cooperative_activity: string;
	cooperative_value: number;
	start_date: Date;
	end_date: Date;
	documents: FileInterface[];
	implementer: string;
	implementation_results: string;
	work_lists: WorkList[];
}

export interface DocumentInterface {
	app_id: string;
	file: File | undefined;
}

export interface ActivityForm {
	app_id: string;
	implementation_results: string;
	documents: DocumentInterface[];
	work_lists: WorkList[];
}
export interface PaymentForm {
	app_id: string;
	nominal: string;
	proof_of_payment: File | undefined;
}

export interface Evaluator {
	app_id?: string;
	name: string;
	occupation: string;
	nup: string;
}

export interface ActivityEvaluationForm {
	app_id: string;
	implementation_result: string;
	evaluator_approver: Evaluator[];
	evaluator_reviewer: Evaluator[];
	completion_accuracy: number;
	payment_accuracy: number;
	coordination_communication: number;
	deliverable_quality: number;
	notes: string;
	suggestion: string;
}

export interface SinglePaymenTerm {
	app_id: string;
	paid_amount: string;
	document: File | undefined;
}

export interface SingleActivityAfterEvaluation {
	app_id: string;
	code: string;
	name: string;
	partner_name: string;
	cooperative_area: string;
	cooperative_activity: string;
	cooperative_value: number;
	start_date: Date;
	end_date: Date;
	documents: FileInterface[];
	implementer: string;
	implementation_results: string;
	final_result: number;
	work_lists: WorkList[];
	refence_number: string;
	cooperation_name: string;
	cooperation_scope: string;
	cooperation_period_in_numeric: string;
	cooperation_period_in_text: string;
	start_date: string;
	end_date: string;
	cooperative_value: string;
	implementation_result: string;
	partner_category: string;
	pic: PartnerPic[];
	evaluator: {
		approver: Evaluator[];
		reviewer: Evaluator[];
	};
	reviews: {
		completion_accuracy: number;
		payment_accuracy: number;
		coordination_communication: number;
		deliverable_quality: number;
	};
	notes: string;
	suggestions: string;
}

export interface ListOfUser {
	item_per_page: number;
	current_page: number;
	last_page: number;
	total: number;
	data: StaffAndCivitas[];
}

export interface StaffAndCivitas {
	app_id: string;
	code: string;
	name: string;
	email: string;
	phone_number: string;
	occupation: string;
	role: string;
	name: string;
	category: string;
	address: string;
	activity_amount: string;
	rating: array | null;
	logo: string | null;
	is_verified: boolean;
}

export interface UserDetail {
	app_id: string;
	code: string;
	nip: string;
	nim: string;
	name: string;
	email: string;
	phone_number: string;
	occupation: string;
	role: string;
	gender: string;
	birthdate: Date | undefined;
}

export interface PartnerPic {
	app_id: string;
	name: string;
	email: string;
	occupation: string;
	phone_number: string;
}

export interface PartnerActivity {
	app_id: string;
	code: string;
	contract_type: string;
	reference_number: string;
	cooperation_name: string;
	final_result: number;
	status: string;
	start_date: Date;
	end_date: Date;
	work_list_done: number;
	work_list_pending: number;
	work_list_total: number;
}

interface Attachment {
	app_id: string;
	file: File | undefined;
	name?: string | null;
	mime_type?: string | null;
	size?: number | null;
	url?: string | null;
}

export interface Partner {
	app_id: string;
	code: string | null;
	name: string;
	pic_name: string;
	email: string;
	category: string;
	address: string;
	logo: string | null;
	metadata: PartnerMetadata;
	is_verified: boolean;
	phone_number: string;
	occupation: string;
	partner: string | null;
	gender: string;
	birthdate: Date | undefined;
	role: string;
	attachments?: Attachment[] | undefined;
}

export interface PartnerMetadata {
	nik: string;
	dasar_bertindak: string;
	nama_direktur_atau_pejabat: string;
	nama_notaris_akta_pendirian: string;
	kedudukan_pendirian: string;
	nomor_akta_pendirian: string;
	tanggal_akta_pendirian: string;
	nomor_sk_ahu: string;
	tanggal_sk_ahu: string;
	nama_notaris_akta_perubahan: string;
	kedudukan_perubahan: string;
	nomor_akta_perubahan: string;
	tanggal_akta_perubahan: string;
	nomor_sk_ahu_perubahan: string;
	tanggal_sk_ahu_perubahan: string;
	pejabat_bertindak: string;
	nama_institusi: string;
	nama_pejabat: string;
	dasar_kewenangan_bertindak: string;
	dasar_pembentukan_kl: string;
	dasar_hukum_pendirian: string;
	nama_pejabat_penandatangan: string;
	nama_yayasan: string;
	nama_pengurus_yayasan: string;
	nomor_akta_pendirian: string;
	tanggal_akta_pendirian: string;
	nomor_sk_ahu_pengesahan: string;
	tanggal_sk_ahu_pengesahan: string;
}

export interface PartnerDetail {
	app_id: string;
	code: string;
	name: string;
	category: string;
	address: string;
	pic: PartnerPic[];
	activity: PartnerActivity[];
	total_activity: number;
	ongoing_activity: number;
	completed_activity: number;
	rating: number;
	logo: string | null;
	metadata: PartnerMetadata | null;
	attachments?: FileInterface[];
}

export interface PartnerPic {
	app_id: string;
	name: string;
	email: string;
	occupation: string;
	phone_number: string;
}

export interface TabInterface {
	id: string;
	value: string;
	name: string;
}

export interface FilterInterface {
	id: string;
	value: string;
	name: string;
}
interface MonthData {
	name: string;
	value: number;
}

interface PieChartData {
	name: string;
	value: number;
	fill: string;
}

interface TooltipProps {
	active?: boolean;
	payload?: Array<{
		value: number;
		payload: MonthData;
	}>;
}

export interface NotificationInterface {
	unread_notification: number;
	detail: {
		app_id: string;
		title: string;
		body: string;
		type: string;
		created_at: Date;
		created_at_human: string;
		read_at: Date;
	}[];
}

export interface DashboardInterface {
	year_of_income: number;
	total_revenue_for_the_year: number;
	one_year_revenue_chart: MonthData[];
	upcoming_payment: {
		app_id: string;
		termin: string;
		due_date: Date;
		amount: number;
		contract_name: string;
		partner_name: string;
	}[];
	cooperations: {
		total: number;
		chart: PieChartData[];
	};
	partners: {
		total: number;
		chart: PieChartData[];
	};
	cooperation_status: {
		total: number;
		Menunggu_Persetujuan: number;
		Disetujui: number;
		Revisi: number;
		Ditolak: number;
		Dibatalkan: number;
	};
	contract_status: {
		total: number;
		Review: number;
		Final: number;
		Aktif: number;
		Berakhir: number;
		Dibatalkan: number;
	};
	activity_status: {
		total: number;
		Belum_Dimulai: number;
		Berlangsung: number;
		Selesai: number;
		Terlambat: number;
	};
}

export interface UserForm {
	app_id: string;
	name: string;
	email: string;
	phone_number: string;
	occupation: string;
	gender: string;
	birthdate: Date | undefined;
	role: string;
}
export interface SharedInterface {
	partner_list: PartnerList[];
	proposal_submissions: ProposalSubmissionList[];
	proposal_submission: ProposalSubmissionDetail;
	approved_proposal: ApprovedProposal;
	cooperative_contracts: CooperativeContractList[];
	cooperative_contract_preview: ContractPreview;
	cooperative_contract_review: CooperativeContractReview;
	cooperative_contract_final: FinalizedContract;
	activities: ActivityList[];
	activity: ActivityDetail;
	activity_evaluations: ActivityEvaluation[];
	activity_evaluation: ActivityEvaluationDetail;
	activity_evaluation_result: SingleActivityAfterEvaluation;
	users: ListOfUser;
	user_detail: UserDetail;
	partner: PartnerDetail;
	partner_pic: PartnerList[];
	auth: Auth;
	userTab: string;
	activityTab: string;
	contractTab: string;
	dashboard: DashboardInterface;
	notifications: NotificationInterface;
	activity_for_dashboard: ListActivityForDashboard[];
	sso_error: string;
	profile: Partner;
	total_proposal: number;
	ongoing_proposal: number;
	completed_proposal: number;
	rejected_proposal: number;
	[key: string]: unknown;
}
