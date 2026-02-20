import { useDebounce } from "@/hooks/use-debounce";
import MobileLayout from "@/layouts/mobile-layout";
import { formatDate } from "@/lib/utils";
import type { ProposalSubmission, SharedInterface } from "@/types";
import { Form, router, useForm, usePage } from "@inertiajs/react";
import { useState } from "react";
import CustomButton from "./custom-button";
import CustomCard from "./custom-card";
import CustomCurrencyInput from "./custom-currency-input";
import CustomDatepicker from "./custom-datepicker";
import CustomHeader from "./custom-header";
import CustomLabelInput from "./custom-label-input";
import CustomSelectbox from "./custom-selectbox";
import CustomTextarea from "./custom-textarea";
import CustomUploader from "./custom-uploader";
import FormSection from "./form-section";
import { Checkbox } from "./ui/checkbox";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "./ui/dialog";
import { Label } from "./ui/label";
import { v4 as uuidv4 } from "uuid";
import DesktopLayout from "@/layouts/desktop-layout";
import CustomBreadcrumbDesktop from "./custom-breadcrumb-desktop";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";

export default function ProposalSubmissionForm() {
	const [open, setOpen] = useState(false);
	const [openDatePickerDesktop, setOpenDatePickerDesktop] = useState(false);

	const [openPartnerDialog, setOpenPartnerDialog] = useState(false);
	const [openPartnerForm, setOpenPartnerForm] = useState(false);
	const [openPICList, setOpenPICList] = useState(false);
	const [openPICForm, setOpenPICForm] = useState(false);
	const [partnerID, setPartnerID] = useState("");
	const [logo, setLogo] = useState<File | undefined>(undefined);
	const [picContact, setPicContact] = useState("");
	const [picPartnerContact, setPicPartnerContact] = useState("");
	const { partner_list, partner_pic, auth, proposal_submission } =
		usePage<SharedInterface>().props;
	const [documentExceeded, setDocumentExceeded] = useState<boolean>(false);
	const [contractDocumentExceeded, setContractDocumentExceeded] =
		useState<boolean>(false);
	const [attachmentExceeded, setAttachmentExceeded] = useState<boolean>(false);
	const [periodeInNumber, setPeriodeInNumber] = useState(
		proposal_submission?.cooperation_period_in_numeric ?? "",
	);
	const userRole = auth.user?.roles[0]?.name;
	const [openNotVefified, setOpenNotVefified] = useState(false);

	const { data, setData, errors, post, transform, processing } =
		useForm<ProposalSubmission>({
			app_id: proposal_submission?.app_id ?? "",
			cooperation_area: proposal_submission?.cooperation_area ?? "",
			cooperation_activity: proposal_submission?.cooperation_activity ?? "",
			submission_response_deadline:
				proposal_submission?.submission_response_deadline ?? undefined,
			cooperation_name: proposal_submission?.cooperation_name ?? "",
			partner_type: proposal_submission?.partners?.[0]?.partner_type ?? "",
			partner_name: proposal_submission?.partners?.[0]?.partner_name ?? "",
			cooperation_scope: proposal_submission?.cooperation_scope ?? "",
			cooperation_period_in_numeric:
				proposal_submission?.cooperation_period_in_numeric ?? "",
			cooperation_period_in_text:
				proposal_submission?.cooperation_period_in_text ?? "",
			funding_type: proposal_submission?.funding_type ?? "",
			cooperation_value: proposal_submission?.cooperation_value ?? "",
			documents: proposal_submission?.documents ?? undefined,
			draft_contract: proposal_submission?.draft_contract ?? undefined,
			contract_type: proposal_submission?.contract_type ?? "",
			attachments: proposal_submission?.attachments ?? [],
			partner_id: proposal_submission?.partners?.[0]?.partner_id ?? undefined,
			partners: proposal_submission?.partners ?? [],
		});

	const debounceSeach = useDebounce((query: string) => {
		router.get(
			"/proposal-submission/add",
			{ category: data.partner_type, search: query || undefined },
			{ preserveState: true, preserveScroll: true },
		);
	}, 300);

	const activity_lists = [
		{
			app_id: "1",
			name: "Penelitian",
			type: "academic",
		},
		{
			app_id: "2",
			name: "Praktek Psikolog",
			type: "academic",
		},
		{
			app_id: "3",
			name: "Magang",
			type: "academic",
		},
		{
			app_id: "4",
			name: "Dosen Tamu",
			type: "academic",
		},
		{
			app_id: "5",
			name: "Penelitian Berbayar",
			type: "non-academic",
		},
		{
			app_id: "6",
			name: "Sponsorship",
			type: "non-academic",
		},
		{
			app_id: "7",
			name: "Assessment",
			type: "non-academic",
		},
		{
			app_id: "8",
			name: "Penyewaan",
			type: "non-academic",
		},
		{
			app_id: "9",
			name: "Renovasi",
			type: "non-academic",
		},
		{
			app_id: "10",
			name: "Aktivitas Lainnya",
			type: "other",
		},
	];

	const [activities, setActivities] = useState(activity_lists);

	const partner_type = [
		{
			app_id: "1",
			name: "Individu",
			type: "partner-type",
		},
		{
			app_id: "2",
			name: "PT (Perseroan Terbatas)",
			type: "partner-type",
		},
		{
			app_id: "3",
			name: "Universitas/Perguruan Tinggi",
			type: "partner-type",
		},
		{
			app_id: "4",
			name: "Kementerian/Lembaga Pemerintah",
			type: "partner-type",
		},
		{
			app_id: "5",
			name: "Yayasan",
			type: "partner-type",
		},
		{
			app_id: "6",
			name: "NGO/BUMN/Asing",
			type: "partner-type",
		},
	];

	const removeAttachment = (id: string) => {
		if (data.attachments) {
			setData(
				"attachments",
				data.attachments.filter((d) => d.app_id !== id),
			);
		}
	};

	const getFormRoute = () => {
		if (proposal_submission?.app_id === undefined) {
			return "/proposal-submission/add";
		}
		return `/proposal-submission/${proposal_submission?.app_id}/edit`;
	};

	function submit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();

		if (
			userRole === "inisiator_eksekutor" &&
			auth?.user?.partner?.is_verified === false
		) {
			setOpenNotVefified(true);
			return;
		}

		if (data?.app_id === undefined || data.app_id === "") {
			transform((data) => {
				return {
					...data,
					attachments:
						data.attachments?.length === 1 &&
						data.attachments[0].file === undefined
							? []
							: data.attachments,
				};
			});
			post("/proposal-submission/submit", {
				preserveScroll: false,
				preserveState: true,
			});
		} else {
			post("/proposal-submission/update", {
				preserveScroll: false,
				preserveState: true,
			});
		}
	}

	const getPathLocation = () => {
		if (proposal_submission === undefined) {
			return "/cooperative-contract?tab=pengajuan";
		}
		return `/proposal-submission/${proposal_submission?.app_id}`;
	};

	return (
		<div>
			<MobileLayout>
				<div className="relative top-10 z-20 flex items-center justify-center lg:hidden">
					<div className="flex w-full flex-col items-center justify-center gap-6 overflow-y-auto pb-10">
						<CustomHeader name="Pengajuan" href={getPathLocation()} />
						<form className="w-full space-y-6" onSubmit={submit}>
							{/* COOPERATION INFORMATION ========================================================================== */}
							<FormSection name="Informasi Kerja Sama" />
							<div className="space-y-6 px-8">
								<CustomLabelInput
									labelID="cooperation-name"
									labelName="Perihal Kerja Sama"
									inputID="cooperation-name"
									onChangeInput={(e) =>
										setData("cooperation_name", e.target.value)
									}
									defaultValue={data.cooperation_name}
								>
									{errors.cooperation_name && (
										<p className="text-xs text-red-500">silahkan isi</p>
									)}
								</CustomLabelInput>

								<div className="flex w-full gap-8">
									<CustomSelectbox
										labelID="cooperation-area"
										labelName="Area Kerja Sama"
										selectID="cooperation-area"
										onValueChange={(e) => {
											setData("cooperation_area", e);
											if (e === "Akademik") {
												setActivities(
													activity_lists.filter(
														(activity) =>
															activity.type === "academic" ||
															activity.type === "other",
													),
												);
											} else {
												setActivities(
													activity_lists.filter(
														(activity) =>
															activity.type === "non-academic" ||
															activity.type === "other",
													),
												);
											}
										}}
										defaultValue={data.cooperation_area}
										items={[
											{
												app_id: "1",
												name: "Non Akademik",
												type: "cooperation-area",
											},
											{
												app_id: "2",
												name: "Akademik",
												type: "cooperation-area",
											},
										]}
									>
										{errors.cooperation_area && (
											<p className="text-xs text-red-500">silahkan pilih</p>
										)}
									</CustomSelectbox>

									<CustomSelectbox
										labelID="cooperation-activity"
										labelName="Aktifitas"
										selectID="cooperation-activity"
										onValueChange={(e) => {
											setData("cooperation_activity", e);
										}}
										defaultValue={data.cooperation_activity}
										items={activities}
										disabled={data.cooperation_area === ""}
									>
										{errors.cooperation_activity && (
											<p className="text-xs text-red-500">silahkan pilih</p>
										)}
									</CustomSelectbox>
								</div>

								<CustomDatepicker
									labelID="submission-response-deadline"
									labelName="Tenggat Usulan"
									open={open}
									setOpen={setOpen}
									dateID="submission-response-deadline"
									useDefaultIcon={false}
									disabled={(date) =>
										date < new Date(new Date().setHours(0, 0, 0, 0))
									}
									dateName={
										data.submission_response_deadline
											? typeof data.submission_response_deadline === "string"
												? formatDate(
														data.submission_response_deadline,
														{
															dateStyle: "short",
														},
														"en-EN",
													)
												: (
														data.submission_response_deadline as Date
													).toLocaleDateString()
											: "Pilih Tanggal"
									}
									selected={
										typeof data.submission_response_deadline === "string"
											? data.submission_response_deadline
												? new Date(`${data.submission_response_deadline}Z`)
												: undefined
											: data.submission_response_deadline
									}
									onSelect={(date) => {
										setData("submission_response_deadline", date);
										setOpen(false);
									}}
								>
									{errors.submission_response_deadline && (
										<p className="text-xs text-red-500">silahkan pilih</p>
									)}
								</CustomDatepicker>

								<CustomTextarea
									labelID="cooperation-scope"
									labelName="Ruang Lingkup"
									inputID="cooperation-scope"
									onChangeInput={(e) =>
										setData("cooperation_scope", e.target.value)
									}
									defaultValue={data.cooperation_scope}
								>
									{errors.cooperation_scope && (
										<p className="text-xs text-red-500">silahkan isi</p>
									)}
								</CustomTextarea>
							</div>

							{/* PARTNER INFORMATION ========================================================================== */}
							{auth.user.partner_id === null && (
								<>
									<FormSection name="Mitra" />
									<div className="space-y-6 px-8">
										<CustomSelectbox
											labelID="partner-type"
											labelName="Jenis Mitra"
											selectID="partner-type"
											onValueChange={(e) => {
												setData("partner_type", e);
												setData("partners", []);
												router.get(
													"/proposal-submission/add",
													{ category: e },
													{ preserveState: true, preserveScroll: true },
												);
											}}
											defaultValue={data.partner_type}
											items={partner_type}
										/>
										<div className="flex w-full flex-col gap-2">
											<Label
												htmlFor="partner-name"
												className="text-xs text-soft-gray"
											>
												Nama Mitra/Organisasi
											</Label>
											<button
												type="button"
												disabled={data.partner_type === ""}
												onClick={() => setOpenPartnerDialog(true)}
												className="flex justify-between border-b-2 p-2 text-left text-sm"
											>
												<p>
													{data.partners && data.partners.length === 0
														? "Pilih Mitra"
														: partner_list.find(
																(partner) =>
																	partner.partner_id ===
																	data?.partners?.[0].partner_id,
															)?.name}
												</p>
												<img
													src="/chevron-down.svg"
													alt="Chevron Down"
													className="h-3 w-3"
												/>
											</button>
										</div>
										{data.partners && data?.partners?.length > 0 && (
											<div className="flex flex-col gap-3">
												{data.partners.map((partner) => (
													<CustomCard
														key={partner.pic_id}
														className="font-inter"
													>
														<div
															className="flex flex-col gap-2"
															key={partner.pic_id}
														>
															<div>
																<Label className="text-xs text-soft-gray">
																	Mitra PIC
																</Label>
																<p className="text-sm">{partner.pic_name}</p>
															</div>
															<div>
																<Label className="text-xs text-soft-gray">
																	Email
																</Label>
																<p className="text-sm">{partner.email}</p>
															</div>
															<div className="flex w-full flex-wrap gap-16">
																<div>
																	<Label className="text-xs text-soft-gray">
																		Kontak PIC
																	</Label>
																	<p className="text-sm">
																		{partner.pic_phone_number}
																	</p>
																</div>
																<div>
																	<Label className="text-xs text-soft-gray">
																		Jabatan
																	</Label>
																	<p className="text-sm">
																		{partner.pic_occupation}
																	</p>
																</div>
															</div>
														</div>
													</CustomCard>
												))}
											</div>
										)}
										<CustomButton
											text="+ Tambah/Ganti PIC"
											onClick={() => {
												router.get(
													getFormRoute(),
													{
														partner_id:
															partnerID === "" ? data.partner_id : partnerID,
														category: data.partner_type,
													},
													{
														preserveScroll: true,
														preserveState: true,
														onSuccess: () => {
															router.reload({
																only: ["partner_pic"],
																data: {
																	category: data.partner_type,
																},
															});
														},
													},
												);
												setOpenPICList(true);
											}}
											variant="outline_ui"
											disabled={
												data.partners === undefined ||
												data.partners.length === 0
											}
										/>
									</div>
								</>
							)}

							<FormSection name="Rencana Pelaksanaan" />
							<div className="space-y-6 px-8">
								<div className="flex gap-4">
									<div className="flex w-full flex-col gap-2">
										<div className="flex gap-2">
											<Label
												htmlFor="cooperation-period-numeric"
												className="text-xs text-soft-gray"
											>
												Periode
											</Label>
											<Tooltip>
												<TooltipTrigger>
													{/* biome-ignore lint/a11y/noSvgWithoutTitle: <explanation> */}
													<svg
														xmlns="http://www.w3.org/2000/svg"
														width="16"
														height="16"
														viewBox="0 0 24 24"
														fill="none"
														stroke="currentColor"
														strokeWidth="2"
														strokeLinecap="round"
														strokeLinejoin="round"
														className="lucide lucide-circle-question-mark-icon lucide-circle-question-mark"
													>
														<circle cx="12" cy="12" r="10" />
														<path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
														<path d="M12 17h.01" />
													</svg>
												</TooltipTrigger>
												<TooltipContent>
													<p>Jangka waktu pelaksanaan/kontrak</p>
												</TooltipContent>
											</Tooltip>
										</div>
										<input
											name="phone_number"
											id="cooperation-period-numeric"
											className="border-t-0 border-r-0 border-b-2 border-l-0 p-0 shadow-none outline-0 focus:border-blue-sky focus:ring-0"
											value={periodeInNumber ?? ""}
											onChange={(e) => {
												const periodeInNumber = e.target.value.replace(
													/[^0-9]/g,
													"",
												);
												setPeriodeInNumber(periodeInNumber);
												setData(
													"cooperation_period_in_numeric",
													periodeInNumber,
												);
											}}
											maxLength={20}
										/>
										{errors.cooperation_period_in_numeric && (
											<p className="text-xs text-red-500">silahkan isi</p>
										)}
									</div>

									<CustomSelectbox
										labelID="cooperation-period-text"
										labelName="Periode"
										selectID="cooperation-period-text"
										items={[
											{
												app_id: "1",
												name: "Bulan",
												type: "cooperation-period-text",
											},
											{
												app_id: "2",
												name: "Tahun",
												type: "cooperation-period-text",
											},
										]}
										onValueChange={(e) => {
											setData("cooperation_period_in_text", e);
										}}
										defaultValue={data.cooperation_period_in_text}
										hidden
										className="mt-[13px]"
									>
										{errors.cooperation_period_in_text && (
											<p className="text-xs text-red-500">silahkan pilih</p>
										)}
									</CustomSelectbox>
								</div>
								<CustomSelectbox
									labelID="fund-type"
									labelName="Jenis Pendanaan"
									selectID="fund-type"
									items={[
										{
											app_id: "1",
											name: "Nominal",
											type: "fund-type",
										},
										{
											app_id: "2",
											name: "Non Nominal",
											type: "fund-type",
										},
									]}
									onValueChange={(e) => {
										setData("funding_type", e);
										if (e === "Non Nominal") {
											setData("cooperation_value", "");
										}
									}}
									defaultValue={data.funding_type as string}
								>
									{errors.funding_type && (
										<p className="text-xs text-red-500">silahkan pilih</p>
									)}
								</CustomSelectbox>

								{data.funding_type === "Nominal" && (
									<CustomCurrencyInput
										labelID="cooperation-value"
										labelName="Nilai Kerja Sama"
										inputID="cooperation-value"
										onValueChange={(e) =>
											setData("cooperation_value", e as string)
										}
										defaultValue={data.cooperation_value as string}
									>
										{errors.cooperation_value && (
											<p className="text-xs text-red-500">silahkan isi</p>
										)}
									</CustomCurrencyInput>
								)}
							</div>

							<FormSection name="Dokumen Pendukung" />
							<div className="space-y-6 px-8">
								<div className="flex gap-4">
									<CustomUploader
										text="Dokumen pengajuan Kerja Sama"
										info="Ukuran file maksimal 10MB, file yang dapat diupload, PDF/DOC"
										accept=".pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
										onChange={(e) => {
											const file = e.target?.files?.[0];
											const maximumSize = 10485760; // 10MB
											if (file && file.size > maximumSize) {
												e.target.value = "";
												setDocumentExceeded(true);
												return;
											}
											setDocumentExceeded(false);
											setData("documents", file);
										}}
										data={data.documents as File}
									>
										{errors.documents && (
											<p className="text-xs text-red-500">silahkan pilih</p>
										)}
										{documentExceeded && (
											<p className="text-xs text-red-500 text-center">
												Ukuran file tidak boleh lebih dari 10MB
											</p>
										)}
									</CustomUploader>
									{data.documents && (
										<button
											type="button"
											onClick={() => setData("documents", undefined)}
										>
											<img src="/trash.svg" alt="Trash Icon" />
										</button>
									)}
								</div>

								<CustomSelectbox
									labelID="contract-type"
									labelName="Jenis kontrak"
									selectID="contract-type"
									onValueChange={(e) => {
										setData("contract_type", e);
									}}
									defaultValue={data.contract_type}
									items={[
										{
											app_id: "1",
											name: "MoU",
											type: "contract-type",
										},
										{
											app_id: "2",
											name: "PKS",
											type: "contract-type",
										},
									]}
								>
									{errors.contract_type && (
										<p className="text-xs text-red-500">silahkan pilih</p>
									)}
								</CustomSelectbox>

								<div className="flex gap-4">
									<CustomUploader
										text="Draft Kontrak"
										info="Ukuran file maksimal 10MB, file yang dapat diupload, PDF/DOC"
										accept=".pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
										onChange={(e) => {
											const file = e.target?.files?.[0];
											const maximumSize = 10485760; // 10MB
											if (file && file.size > maximumSize) {
												e.target.value = "";
												setContractDocumentExceeded(true);
												return;
											}
											setData("draft_contract", file);
											setContractDocumentExceeded(false);
										}}
										data={data.draft_contract as File}
									>
										{contractDocumentExceeded && (
											<p className="text-xs text-red-500 text-center">
												Ukuran file tidak boleh lebih dari 10MB
											</p>
										)}
									</CustomUploader>
									{data.draft_contract && (
										<button
											type="button"
											onClick={() => setData("draft_contract", undefined)}
										>
											<img src="/trash.svg" alt="Trash Icon" />
										</button>
									)}
								</div>

								<p className="text-meteorite font-quicksand font-bold">
									Lampiran
								</p>
								{data.attachments?.map((attachment) => (
									<div key={attachment.app_id} className="flex gap-4">
										<CustomUploader
											text="Lampiran"
											info="Ukuran file maksimal 10MB, file yang dapat diupload, PDF/DOC"
											accept=".pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
											onChange={(e) => {
												const file = e.target?.files?.[0];
												const maximumSize = 10485760; // 10MB
												if (file && file.size > maximumSize) {
													e.target.value = "";
													return;
												}
												setData(
													"attachments",
													data.attachments?.map((doc) =>
														doc.app_id === attachment.app_id
															? { ...doc, file: file }
															: doc,
													),
												);
											}}
											data={attachment.file}
										/>
										<button
											type="button"
											onClick={() => removeAttachment(attachment.app_id)}
										>
											<img src="/trash.svg" alt="Trash Icon" />
										</button>
									</div>
								))}
								<CustomUploader
									text="Lampiran"
									info="Ukuran file maksimal 10MB, file yang dapat diupload, PDF/DOC"
									accept=".pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
									onChange={(e) => {
										const file = e.target?.files?.[0];
										const maximumSize = 10485760; // 10MB
										if (file && file.size > maximumSize) {
											e.target.value = "";
											setAttachmentExceeded(true);
											return;
										}
										if (data.attachments) {
											setData("attachments", [
												...data.attachments,
												{ app_id: uuidv4(), file: file },
											]);
											setAttachmentExceeded(false);
										}
									}}
								>
									{attachmentExceeded && (
										<p className="text-xs text-red-500 text-center">
											Ukuran file tidak boleh lebih dari 10MB
										</p>
									)}
								</CustomUploader>

								<div className="flex flex-col items-center justify-center gap-4 pt-4">
									<CustomButton
										text={
											!processing
												? "Simpan Pengajuan"
												: "Pengajuan sedang disimpan..."
										}
										variant="primary_ui"
										type="submit"
										disabled={processing}
										className="w-[230px] bg-dallas-green hover:bg-dallas-green"
									/>
									<CustomButton
										text="Batalkan"
										variant="primary_ui"
										type="button"
										disabled={processing}
										onClick={() => window.history.back()}
										className="w-[230px] bg-white text-warm-red hover:bg-white"
									/>
								</div>
							</div>
						</form>

						{/* ============================= LIST OF PARTNERS DIALOG ============================= */}
						<Dialog
							open={openPartnerDialog}
							onOpenChange={setOpenPartnerDialog}
						>
							<DialogContent className="w-[350px] rounded-2xl border-none p-0 sm:max-w-[350px] [&>button]:hidden">
								<DialogHeader>
									<DialogTitle hidden />
									<DialogDescription hidden />
								</DialogHeader>
								<div className="flex flex-col gap-4 px-2">
									<div className="relative px-4">
										<img
											src="/search.svg"
											alt="Search Icon"
											className="absolute top-3 left-6 w-4"
										/>
										<input
											id="search-partner"
											type="text"
											placeholder="Cari Mitra"
											autoComplete="false"
											onChange={(e) => {
												debounceSeach(e.target.value);
											}}
											className="w-full rounded-[30px] border-0 border-none bg-grey-ui px-8 py-2 font-inter placeholder:text-sm focus-visible:ring-2 focus-visible:ring-blue-ui focus-visible:outline-none"
										/>
									</div>
									<div>
										{partner_list.length > 0 ? (
											partner_list.map((partner) => (
												<div
													key={partner.partner_id}
													className="flex rounded-[6px] hover:bg-slate-divide-100"
												>
													{data.partners &&
														data.partners?.length > 0 &&
														partner.partner_id ===
															data?.partners?.[0].partner_id && (
															<div className="my-auto pl-2">
																<img
																	src="/check.svg"
																	alt="Check Icon"
																	className="my-auto h-4 w-4"
																/>
															</div>
														)}
													<button
														type="button"
														className={`w-full cursor-pointer ${data.partners && data?.partners?.length > 0 && partner.partner_id === data?.partners?.[0]?.partner_id ? "px-2" : "px-8"} py-1 text-left`}
														onClick={() => {
															setData("partners", [
																{
																	partner_id: partner.partner_id,
																	pic_id: partner.pic_id,
																	email: partner.email,
																	pic_occupation: partner.pic_occupation,
																	pic_phone_number: partner.pic_phone_number,
																	pic_name: partner.pic_name,
																},
															]);
															setPartnerID(partner.partner_id);
															setData("partner_id", partner.pic_id);
															setOpenPartnerDialog(false);
														}}
													>
														{partner.name}
													</button>
												</div>
											))
										) : (
											<p>Daftar Mitra belum tersedia</p>
										)}
									</div>
								</div>
								<DialogFooter
									className="cursor-pointer rounded-br-2xl rounded-bl-2xl bg-blue-ui py-3 pl-8 font-inter text-sm text-white"
									onClick={() => {
										setOpenPartnerDialog(false);
										setOpenPartnerForm(true);
										setLogo(undefined);
										setPicPartnerContact("");
									}}
								>
									+ DAFTARKAN MITRA BARU
								</DialogFooter>
							</DialogContent>
						</Dialog>

						{/* ============================= CREATE PARTNER DIALOG ============================= */}
						<Dialog open={openPartnerForm} onOpenChange={setOpenPartnerForm}>
							<DialogContent className="w-[430px] rounded-2xl border-none px-4 sm:max-w-[430px] [&>button]:hidden">
								<DialogHeader>
									<DialogTitle className="font-inter font-medium">
										Mitra Baru
									</DialogTitle>
									<DialogDescription hidden />
								</DialogHeader>
								<Form
									className="space-y-4 px-6"
									action="/proposal-submission/add"
									method="post"
									transform={(data) => ({
										...data,
										partner_id: partnerID,
										partner_logo: logo,
										pic_phone_number: picPartnerContact,
										is_pic: false,
									})}
									onSuccess={() => {
										router.reload({
											only: ["partner_list"],
											data: {
												category: data.partner_type,
											},
										});
										setOpenPartnerForm(false);
										setOpenPartnerDialog(true);
										setPicPartnerContact("");
									}}
									options={{
										preserveScroll: true,
										preserveState: true,
									}}
									resetOnSuccess
								>
									{({ errors }) => (
										<>
											<CustomSelectbox
												labelID="partner-type"
												labelName="Jenis Mitra"
												selectID="partner-type"
												name="category"
												defaultValue={data.partner_type}
												items={partner_type}
											>
												{errors.category && (
													<p className="text-xs text-red-500">silahkan pilih</p>
												)}
											</CustomSelectbox>

											<CustomLabelInput
												labelID="partner-name"
												labelName="Nama Mitra / Organisasi"
												inputID="partner-name"
												name="name"
											>
												{errors.name && (
													<p className="text-xs text-red-500">silahkan isi</p>
												)}
											</CustomLabelInput>

											<CustomLabelInput
												labelID="partner-address"
												labelName="Alamat"
												inputID="partner-address"
												name="address"
											>
												{errors.address && (
													<p className="text-xs text-red-500">silahkan isi</p>
												)}
											</CustomLabelInput>

											<CustomLabelInput
												labelID="partner-pic-name"
												labelName="Nama Mitra PIC"
												inputID="partner-pic-name"
												name="pic_name"
											>
												{errors.pic_name && (
													<p className="text-xs text-red-500">silahkan isi</p>
												)}
											</CustomLabelInput>

											<CustomLabelInput
												labelID="partner-pic-email"
												labelName="Email"
												inputID="partner-pic-email"
												name="email"
												type="email"
											>
												{errors.email && (
													<p className="text-xs text-red-500">silahkan isi</p>
												)}
											</CustomLabelInput>

											<div className="flex max-w-80 gap-4">
												<CustomLabelInput
													labelID="partner-pic-occupation"
													labelName="Jabatan"
													inputID="partner-pic-occupation"
													name="pic_occupation"
													className="w-full"
												>
													{errors.pic_occupation && (
														<p className="text-xs text-red-500">silahkan isi</p>
													)}
												</CustomLabelInput>
												<div className="flex w-full flex-col gap-2">
													<Label
														htmlFor="pic_phone_number"
														className="text-xs text-soft-gray"
													>
														No Kontak
													</Label>
													<input
														name="pic_phone_number"
														id="pic_phone_number"
														className="border-t-0 border-r-0 border-b-2 border-l-0 p-0 shadow-none outline-0 focus:border-blue-sky focus:ring-0"
														value={picPartnerContact ?? ""}
														onChange={(e) => {
															const phoneNumber = e.target.value.replace(
																/[^0-9]/g,
																"",
															);
															setPicPartnerContact(phoneNumber);
														}}
														maxLength={20}
													/>
													{errors.pic_phone_number && (
														<p className="text-xs text-red-500">silahkan isi</p>
													)}
												</div>
											</div>
											<CustomUploader
												text="Logo Mitra (opsional)"
												info="Ukuran file maksimal 1MB, file yang dapat diupload PNG/JPG"
												accept="image/jpg, image/jpeg, image/png"
												name="partner_logo"
												onChange={(e) => {
													const file = e.target?.files?.[0];
													const maximumSize = 10485760; // 10MB
													if (file && file.size > maximumSize) {
														e.target.value = "";
														return;
													}
													setLogo(file);
												}}
												data={logo}
											/>
											<div className="flex gap-4 pt-4">
												<CustomButton
													text="Batal"
													variant="secondary_ui"
													onClick={() => {
														setOpenPartnerForm(false);
														setOpenPartnerDialog(true);
														setLogo(undefined);
														setPicPartnerContact("");
													}}
												/>
												<CustomButton
													text="Simpan"
													variant="primary_ui"
													type="submit"
												/>
											</div>
										</>
									)}
								</Form>
							</DialogContent>
						</Dialog>

						{/* ============================= LIST OF PARTNER PIC DIALOG ============================= */}
						<Dialog open={openPICList} onOpenChange={setOpenPICList}>
							<DialogContent className="max-h-[550px] w-[400px] overflow-y-auto rounded-2xl border-none sm:max-w-[400px] [&>button]:hidden">
								<DialogHeader>
									<DialogTitle className="font-inter font-medium">
										Daftar PIC
									</DialogTitle>
									<DialogDescription hidden />
								</DialogHeader>

								{partner_pic && partner_pic?.length > 0 && (
									<div className="space-y-4">
										{partner_pic.map((partner) => (
											<Label
												className="flex gap-3 rounded-[15px] bg-white p-3 px-[23px] py-[17px] font-inter shadow-card hover:bg-accent/50 has-[[aria-checked=true]]:border has-[[aria-checked=true]]:border-blue-ui has-[[aria-checked=true]]:bg-blue-light"
												key={partner.pic_id}
											>
												<div className="flex w-full flex-col gap-2">
													<div>
														<Label className="text-xs text-soft-gray">
															Mitra PIC
														</Label>
														<p className="text-sm">{partner.pic_name}</p>
													</div>
													<div>
														<Label className="text-xs text-soft-gray">
															Email
														</Label>
														<p className="text-sm">{partner.email}</p>
													</div>
													<div className="flex w-full flex-wrap gap-16">
														<div>
															<Label className="text-xs text-soft-gray">
																Kontak PIC
															</Label>
															<p className="text-sm">
																{partner.pic_phone_number}
															</p>
														</div>
														<div>
															<Label className="text-xs text-soft-gray">
																Jabatan
															</Label>
															<p className="text-sm">
																{partner.pic_occupation}
															</p>
														</div>
													</div>
												</div>
												<Checkbox
													id={partner.partner_id}
													defaultChecked={
														data.partners &&
														data.partners.filter(
															(p) => p.pic_id === partner.pic_id,
														).length > 0
													}
													onCheckedChange={(e) => {
														const currentPartner = data.partners ?? [];
														if (e) {
															setData("partners", [...currentPartner, partner]);
														} else {
															setData(
																"partners",
																currentPartner.filter(
																	(p) => p.pic_id !== partner.pic_id,
																),
															);
														}
													}}
													className="h-[32px] w-[32px] rounded-full data-[state=checked]:border-blue-ui data-[state=checked]:bg-blue-ui data-[state=checked]:text-white"
												/>
											</Label>
										))}
									</div>
								)}
								<div className="space-y-4">
									<CustomButton
										text="+ Tambah PIC Baru"
										onClick={() => {
											setOpenPICList(false);
											setOpenPICForm(true);
											setPicContact("");
										}}
										variant="primary_ui"
									/>
								</div>
							</DialogContent>
						</Dialog>

						{/* ============================= CREATE PIC DIALOG ============================= */}
						<Dialog open={openPICForm} onOpenChange={setOpenPICForm}>
							<DialogContent className="w-[400px] rounded-2xl border-none px-4 sm:max-w-[400px] [&>button]:hidden">
								<DialogHeader>
									<DialogTitle className="font-inter font-medium">
										Tambah PIC Baru
									</DialogTitle>
									<DialogDescription hidden />
								</DialogHeader>
								<Form
									className="space-y-4 px-6"
									action="/proposal-submission/add"
									method="post"
									transform={(data) => ({
										...data,
										partner_id: partnerID,
										is_pic: true,
										phone_number: picContact,
									})}
									onSuccess={() => {
										router.reload({
											only: ["partner_pic"],
										});
										setOpenPICForm(false);
										setOpenPICList(true);
										setPicContact("");
									}}
									options={{
										preserveScroll: true,
										preserveState: true,
									}}
									resetOnSuccess
								>
									{({ errors }) => (
										<>
											<CustomLabelInput
												labelID="pic-name"
												labelName="Nama Mitra PIC"
												inputID="pic-name"
												name="name"
											>
												{errors.name && (
													<p className="text-xs text-red-500">silahkan isi</p>
												)}
											</CustomLabelInput>

											<CustomLabelInput
												labelID="pic-email"
												labelName="Email"
												inputID="pic-email"
												name="email"
												type="email"
											>
												{errors.email && (
													<p className="text-xs text-red-500">silahkan isi</p>
												)}
											</CustomLabelInput>

											<CustomLabelInput
												labelID="pic-occupation"
												labelName="Jabatan"
												inputID="pic-occupation"
												name="occupation"
											>
												{errors.occupation && (
													<p className="text-xs text-red-500">silahkan isi</p>
												)}
											</CustomLabelInput>

											<div className="flex w-full flex-col gap-2">
												<Label
													htmlFor="pic_phone_number"
													className="text-xs text-soft-gray"
												>
													No Kontak
												</Label>
												<input
													name="phone_number"
													id="pic_phone_number"
													className="border-t-0 border-r-0 border-b-2 border-l-0 p-0 shadow-none outline-0 focus:border-blue-sky focus:ring-0"
													value={picContact ?? ""}
													onChange={(e) => {
														const phoneNumber = e.target.value.replace(
															/[^0-9]/g,
															"",
														);
														setPicContact(phoneNumber);
													}}
													maxLength={20}
												/>
												{errors.phone_number && (
													<p className="text-xs text-red-500">silahkan isi</p>
												)}
											</div>

											<div className="flex gap-4 pt-4">
												<CustomButton
													text="Batal"
													variant="secondary_ui"
													onClick={() => {
														setOpenPICForm(false);
														setOpenPICList(true);
														setPicContact("");
													}}
												/>
												<CustomButton
													text="Simpan"
													variant="primary_ui"
													type="submit"
												/>
											</div>
										</>
									)}
								</Form>
							</DialogContent>
						</Dialog>
					</div>
				</div>
			</MobileLayout>

			<DesktopLayout>
				<div className="flex flex-col gap-8 px-[180px] pt-10 pb-40">
					<div>
						<CustomBreadcrumbDesktop
							text="Kerjasama / Pengajuan"
							className="text-blue-process"
							href="/cooperative-contract"
						/>
						<p className="font-quicksand text-2xl font-bold text-blue-ui-dark">
							Pengajuan
						</p>
					</div>

					<form className="w-full space-y-6" onSubmit={submit}>
						{/* COOPERATION INFORMATION ========================================================================== */}
						<div className="space-y-6 px-5 pt-[15px] pb-8 shadow-card rounded-[15px] bg-white">
							<FormSection name="Informasi Kerja Sama" className="px-0" />
							<CustomLabelInput
								labelID="cooperation-name"
								labelName="Perihal Kerja Sama"
								inputID="cooperation-name"
								onChangeInput={(e) =>
									setData("cooperation_name", e.target.value)
								}
								defaultValue={data.cooperation_name}
							>
								{errors.cooperation_name && (
									<p className="text-xs text-red-500">silahkan isi</p>
								)}
							</CustomLabelInput>

							<div className="flex w-full gap-8">
								<CustomSelectbox
									labelID="cooperation-area"
									labelName="Area Kerja Sama"
									selectID="cooperation-area"
									onValueChange={(e) => {
										setData("cooperation_area", e);
										if (e === "Akademik") {
											setActivities(
												activity_lists.filter(
													(activity) =>
														activity.type === "academic" ||
														activity.type === "other",
												),
											);
										} else {
											setActivities(
												activity_lists.filter(
													(activity) =>
														activity.type === "non-academic" ||
														activity.type === "other",
												),
											);
										}
									}}
									defaultValue={data.cooperation_area}
									items={[
										{
											app_id: "1",
											name: "Non Akademik",
											type: "cooperation-area",
										},
										{
											app_id: "2",
											name: "Akademik",
											type: "cooperation-area",
										},
									]}
								>
									{errors.cooperation_area && (
										<p className="text-xs text-red-500">silahkan pilih</p>
									)}
								</CustomSelectbox>

								<CustomSelectbox
									labelID="cooperation-activity"
									labelName="Aktifitas"
									selectID="cooperation-activity"
									onValueChange={(e) => {
										setData("cooperation_activity", e);
									}}
									defaultValue={data.cooperation_activity}
									items={activities}
									disabled={data.cooperation_area === ""}
								>
									{errors.cooperation_activity && (
										<p className="text-xs text-red-500">silahkan pilih</p>
									)}
								</CustomSelectbox>
							</div>

							<CustomDatepicker
								labelID="submission-response-deadline"
								labelName="Tenggat Usulan"
								open={openDatePickerDesktop}
								setOpen={setOpenDatePickerDesktop}
								dateID="submission-response-deadline"
								useDefaultIcon={false}
								disabled={(date) =>
									date < new Date(new Date().setHours(0, 0, 0, 0))
								}
								dateName={
									data.submission_response_deadline
										? typeof data.submission_response_deadline === "string"
											? formatDate(
													data.submission_response_deadline,
													{
														dateStyle: "short",
													},
													"en-EN",
												)
											: (
													data.submission_response_deadline as Date
												).toLocaleDateString()
										: "Pilih Tanggal"
								}
								selected={
									typeof data.submission_response_deadline === "string"
										? data.submission_response_deadline
											? new Date(`${data.submission_response_deadline}Z`)
											: undefined
										: data.submission_response_deadline
								}
								onSelect={(date) => {
									setData("submission_response_deadline", date);
									setOpenDatePickerDesktop(false);
								}}
							>
								{errors.submission_response_deadline && (
									<p className="text-xs text-red-500">silahkan pilih</p>
								)}
							</CustomDatepicker>

							<CustomTextarea
								labelID="cooperation-scope"
								labelName="Ruang Lingkup"
								inputID="cooperation-scope"
								onChangeInput={(e) =>
									setData("cooperation_scope", e.target.value)
								}
								defaultValue={data.cooperation_scope}
							>
								{errors.cooperation_scope && (
									<p className="text-xs text-red-500">silahkan isi</p>
								)}
							</CustomTextarea>
						</div>

						<div className="flex gap-4">
							{/* PARTNER INFORMATION ========================================================================== */}
							{auth.user.partner_id === null && (
								<div className="space-y-6 px-5 pt-[15px] pb-8 shadow-card rounded-[15px] bg-white w-full">
									<FormSection name="Mitra" className="px-0" />
									<CustomSelectbox
										labelID="partner-type"
										labelName="Jenis Mitra"
										selectID="partner-type"
										onValueChange={(e) => {
											setData("partner_type", e);
											setData("partners", []);
											router.get(
												"/proposal-submission/add",
												{ category: e },
												{ preserveState: true, preserveScroll: true },
											);
										}}
										defaultValue={data.partner_type}
										items={partner_type}
									/>
									<div className="flex w-full flex-col gap-2">
										<Label
											htmlFor="partner-name"
											className="text-xs text-soft-gray"
										>
											Nama Mitra/Organisasi
										</Label>
										<button
											type="button"
											disabled={data.partner_type === ""}
											onClick={() => setOpenPartnerDialog(true)}
											className="flex justify-between border-b-2 p-2 text-left text-sm"
										>
											<p>
												{data.partners && data.partners.length === 0
													? "Pilih Mitra"
													: partner_list.find(
															(partner) =>
																partner.partner_id ===
																data?.partners?.[0].partner_id,
														)?.name}
											</p>
											<img
												src="/chevron-down.svg"
												alt="Chevron Down"
												className="h-3 w-3"
											/>
										</button>
									</div>
									{data.partners && data?.partners?.length > 0 && (
										<div className="flex flex-col gap-3">
											{data.partners.map((partner) => (
												<CustomCard key={partner.pic_id} className="font-inter">
													<div
														className="flex flex-col gap-2"
														key={partner.pic_id}
													>
														<div>
															<Label className="text-xs text-soft-gray">
																Mitra PIC
															</Label>
															<p className="text-sm">{partner.pic_name}</p>
														</div>
														<div>
															<Label className="text-xs text-soft-gray">
																Email
															</Label>
															<p className="text-sm">{partner.email}</p>
														</div>
														<div className="flex w-full flex-wrap gap-16">
															<div>
																<Label className="text-xs text-soft-gray">
																	Kontak PIC
																</Label>
																<p className="text-sm">
																	{partner.pic_phone_number}
																</p>
															</div>
															<div>
																<Label className="text-xs text-soft-gray">
																	Jabatan
																</Label>
																<p className="text-sm">
																	{partner.pic_occupation}
																</p>
															</div>
														</div>
													</div>
												</CustomCard>
											))}
										</div>
									)}
									<CustomButton
										className="w-fit"
										text="+ Tambah/Ganti PIC"
										onClick={() => {
											router.get(
												getFormRoute(),
												{
													partner_id:
														partnerID === "" ? data.partner_id : partnerID,
													category: data.partner_type,
												},
												{
													preserveScroll: true,
													preserveState: true,
													onSuccess: () => {
														router.reload({
															only: ["partner_pic"],
															data: {
																category: data.partner_type,
															},
														});
													},
												},
											);
											setOpenPICList(true);
										}}
										variant="outline_ui"
										disabled={
											data.partners === undefined || data.partners.length === 0
										}
									/>
								</div>
							)}

							<div className="space-y-6 px-5 pt-[15px] pb-8 shadow-card rounded-[15px] bg-white w-full">
								<FormSection name="Rencana Pelaksanaan" className="px-0" />
								<div className="flex gap-4">
									<div className="flex w-full flex-col gap-2">
										<div className="flex gap-2">
											<Label
												htmlFor="cooperation-period-numeric"
												className="text-xs text-soft-gray"
											>
												Periode
											</Label>
											<Tooltip>
												<TooltipTrigger>
													{/* biome-ignore lint/a11y/noSvgWithoutTitle: <explanation> */}
													<svg
														xmlns="http://www.w3.org/2000/svg"
														width="16"
														height="16"
														viewBox="0 0 24 24"
														fill="none"
														stroke="currentColor"
														strokeWidth="2"
														strokeLinecap="round"
														strokeLinejoin="round"
														className="lucide lucide-circle-question-mark-icon lucide-circle-question-mark"
													>
														<circle cx="12" cy="12" r="10" />
														<path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
														<path d="M12 17h.01" />
													</svg>
												</TooltipTrigger>
												<TooltipContent>
													<p>Jangka waktu pelaksanaan/kontrak</p>
												</TooltipContent>
											</Tooltip>
										</div>
										<input
											name="phone_number"
											id="cooperation-period-numeric"
											className="border-t-0 border-r-0 border-b-2 border-l-0 p-0 shadow-none outline-0 focus:border-blue-sky focus:ring-0"
											value={periodeInNumber ?? ""}
											onChange={(e) => {
												const periodeInNumber = e.target.value.replace(
													/[^0-9]/g,
													"",
												);
												setPeriodeInNumber(periodeInNumber);
												setData(
													"cooperation_period_in_numeric",
													periodeInNumber,
												);
											}}
											maxLength={20}
										/>
										{errors.cooperation_period_in_numeric && (
											<p className="text-xs text-red-500">silahkan isi</p>
										)}
									</div>

									<CustomSelectbox
										labelID="cooperation-period-text"
										labelName="Periode"
										selectID="cooperation-period-text"
										items={[
											{
												app_id: "1",
												name: "Bulan",
												type: "cooperation-period-text",
											},
											{
												app_id: "2",
												name: "Tahun",
												type: "cooperation-period-text",
											},
										]}
										onValueChange={(e) => {
											setData("cooperation_period_in_text", e);
										}}
										defaultValue={data.cooperation_period_in_text}
										hidden
										className="mt-[13px]"
									>
										{errors.cooperation_period_in_text && (
											<p className="text-xs text-red-500">silahkan pilih</p>
										)}
									</CustomSelectbox>
								</div>
								<CustomSelectbox
									labelID="fund-type"
									labelName="Jenis Pendanaan"
									selectID="fund-type"
									items={[
										{
											app_id: "1",
											name: "Nominal",
											type: "fund-type",
										},
										{
											app_id: "2",
											name: "Non Nominal",
											type: "fund-type",
										},
									]}
									onValueChange={(e) => {
										setData("funding_type", e);
										if (e === "Non Nominal") {
											setData("cooperation_value", "");
										}
									}}
									defaultValue={data.funding_type as string}
								>
									{errors.funding_type && (
										<p className="text-xs text-red-500">silahkan pilih</p>
									)}
								</CustomSelectbox>

								{data.funding_type === "Nominal" && (
									<CustomCurrencyInput
										labelID="cooperation-value"
										labelName="Nilai Kerja Sama"
										inputID="cooperation-value"
										onValueChange={(e) =>
											setData("cooperation_value", e as string)
										}
										defaultValue={data.cooperation_value as string}
									>
										{errors.cooperation_value && (
											<p className="text-xs text-red-500">silahkan isi</p>
										)}
									</CustomCurrencyInput>
								)}
							</div>
						</div>

						<div className="space-y-6 px-5 pt-[15px] pb-8 shadow-card rounded-[15px] bg-white">
							<FormSection name="Dokumen Pendukung" className="px-0" />
							<div className="flex gap-[60px]">
								<div className="w-full space-y-8">
									<div className="flex gap-4">
										<CustomUploader
											text="Dokumen pengajuan Kerja Sama"
											info="Ukuran file maksimal 10MB, file yang dapat diupload, PDF/DOC"
											accept=".pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
											onChange={(e) => {
												const file = e.target?.files?.[0];
												const maximumSize = 10485760; // 10MB
												if (file && file.size > maximumSize) {
													e.target.value = "";
													setDocumentExceeded(true);
													return;
												}
												setDocumentExceeded(false);
												setData("documents", file);
											}}
											data={data.documents as File}
										>
											{errors.documents && (
												<p className="text-xs text-red-500">silahkan pilih</p>
											)}
											{documentExceeded && (
												<p className="text-xs text-red-500 text-center">
													Ukuran file tidak boleh lebih dari 10MB
												</p>
											)}
										</CustomUploader>
										{data.documents && (
											<button
												type="button"
												onClick={() => setData("documents", undefined)}
											>
												<img src="/trash.svg" alt="Trash Icon" />
											</button>
										)}
									</div>

									<div className="space-y-4">
										<CustomSelectbox
											labelID="contract-type"
											labelName="Jenis kontrak"
											selectID="contract-type"
											onValueChange={(e) => {
												setData("contract_type", e);
											}}
											defaultValue={data.contract_type}
											items={[
												{
													app_id: "1",
													name: "MoU",
													type: "contract-type",
												},
												{
													app_id: "2",
													name: "PKS",
													type: "contract-type",
												},
											]}
										>
											{errors.contract_type && (
												<p className="text-xs text-red-500">silahkan pilih</p>
											)}
										</CustomSelectbox>

										<div className="flex gap-4">
											<CustomUploader
												text="Draft Kontrak"
												info="Ukuran file maksimal 10MB, file yang dapat diupload, PDF/DOC"
												accept=".pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
												onChange={(e) => {
													const file = e.target?.files?.[0];
													const maximumSize = 10485760; // 10MB
													if (file && file.size > maximumSize) {
														e.target.value = "";
														setContractDocumentExceeded(true);
														return;
													}
													setData("draft_contract", file);
													setContractDocumentExceeded(false);
												}}
												data={data.draft_contract as File}
											>
												{contractDocumentExceeded && (
													<p className="text-xs text-red-500 text-center">
														Ukuran file tidak boleh lebih dari 10MB
													</p>
												)}
											</CustomUploader>
											{data.draft_contract && (
												<button
													type="button"
													onClick={() => setData("draft_contract", undefined)}
												>
													<img src="/trash.svg" alt="Trash Icon" />
												</button>
											)}
										</div>
									</div>
								</div>

								<div className="w-full space-y-2">
									<p className="text-meteorite font-quicksand font-bold">
										Lampiran
									</p>
									{data.attachments?.map((attachment) => (
										<div key={attachment.app_id} className="flex gap-4">
											<CustomUploader
												text="Lampiran"
												info="Ukuran file maksimal 10MB, file yang dapat diupload, PDF/DOC"
												accept=".pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
												onChange={(e) => {
													const file = e.target?.files?.[0];
													const maximumSize = 10485760; // 10MB
													if (file && file.size > maximumSize) {
														e.target.value = "";
														return;
													}
													setData(
														"attachments",
														data.attachments?.map((doc) =>
															doc.app_id === attachment.app_id
																? { ...doc, file: file }
																: doc,
														),
													);
												}}
												data={attachment.file}
											/>
											<button
												type="button"
												onClick={() => removeAttachment(attachment.app_id)}
											>
												<img src="/trash.svg" alt="Trash Icon" />
											</button>
										</div>
									))}
									<CustomUploader
										text="Lampiran"
										info="Ukuran file maksimal 10MB, file yang dapat diupload, PDF/DOC"
										accept=".pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
										onChange={(e) => {
											const file = e.target?.files?.[0];
											const maximumSize = 10485760; // 10MB
											if (file && file.size > maximumSize) {
												e.target.value = "";
												setAttachmentExceeded(true);
												return;
											}
											if (data.attachments) {
												setData("attachments", [
													...data.attachments,
													{ app_id: uuidv4(), file: file },
												]);
												setAttachmentExceeded(false);
											}
										}}
									>
										{attachmentExceeded && (
											<p className="text-xs text-red-500 text-center">
												Ukuran file tidak boleh lebih dari 10MB
											</p>
										)}
									</CustomUploader>
								</div>
							</div>
						</div>

						<div className="flex flex-col items-center justify-center gap-4 pt-4">
							<CustomButton
								text={
									!processing
										? "Simpan Pengajuan"
										: "Pengajuan sedang disimpan..."
								}
								variant="primary_ui"
								type="submit"
								disabled={processing}
								className="w-[230px] bg-dallas-green hover:bg-dallas-green cursor-pointer"
							/>
							<CustomButton
								text="Batalkan"
								variant="primary_ui"
								type="button"
								disabled={processing}
								onClick={() => window.history.back()}
								className="w-[230px] bg-white text-warm-red hover:bg-white cursor-pointer"
							/>
						</div>
					</form>
				</div>
			</DesktopLayout>

			{/*  ==================== NOT COMPLETE REPORT ACTIVITY CONFIRMATION DIALOG ====================  */}
			<Dialog open={openNotVefified} onOpenChange={setOpenNotVefified}>
				<DialogContent className="w-[400px] rounded-2xl border-none px-4 sm:max-w-[400px] [&>button]:hidden">
					<DialogHeader hidden>
						<DialogTitle hidden />
						<DialogDescription hidden />
					</DialogHeader>
					<div className="space-y-8">
						<div className="flex flex-col items-center justify-center">
							<img src="/warning-dialog.svg" alt="Warning Confirmation Icon" />
							<div className="space-y-3">
								<p className="text-center font-medium text-meteorite">
									Anda mitra belum terverifikasi, pengajuan Anda mungkin akan
									ditolak/revisi. harap lengkapi data mitra pada profil untuk
									verifikasi
								</p>
							</div>
						</div>

						<CustomButton
							text="Lihat Profil"
							variant="primary_ui"
							type="button"
							className="bg-mist-grey text-soft-gray hover:bg-mist-grey"
							onClick={() => {
								setOpenNotVefified(false);
								router.visit("/profile");
							}}
						/>
					</div>
				</DialogContent>
			</Dialog>
		</div>
	);
}
