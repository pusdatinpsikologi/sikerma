import CustomBreadcrumbDesktop from "@/components/custom-breadcrumb-desktop";
import CustomButton from "@/components/custom-button";
import CustomCard from "@/components/custom-card";
import CustomCurrencyInput from "@/components/custom-currency-input";
import CustomDatepicker from "@/components/custom-datepicker";
import CustomFilePreview from "@/components/custom-file-preview";
import CustomHeader from "@/components/custom-header";
import CustomLabelInput from "@/components/custom-label-input";
import CustomSelectbox from "@/components/custom-selectbox";
import CustomTextarea from "@/components/custom-textarea";
import CustomUploader from "@/components/custom-uploader";
import FormSection from "@/components/form-section";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import DesktopLayout from "@/layouts/desktop-layout";
import MobileLayout from "@/layouts/mobile-layout";
import type {
	CooperativeContractForm,
	PaymentTerms,
	SharedInterface,
} from "@/types";
import { Link, useForm, usePage } from "@inertiajs/react";
import { format } from "date-fns";
import { useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";

export default function AddCooperativeContract() {
	const { approved_proposal } = usePage<SharedInterface>().props;
	const [openFinalizationDeadline, setOpenFinalizationDeadline] =
		useState(false);

	const [openFinalizationDeadlineDesktop, setOpenFinalizationDeadlineDesktop] =
		useState(false);

	const [openStartContract, setOpenStartContract] = useState(false);
	const [openStartContractDesktop, setOpenStartContractDesktop] =
		useState(false);

	const [openEndContract, setOpenEndContract] = useState(false);
	const [openEndContractDesktop, setOpenEndContractDesktop] = useState(false);

	const [openConfirmation, setOpenConfirmation] = useState(false);
	const [openContractConfirmation, setOpenContractConfirmation] =
		useState(false);

	const [fileUrl, setFileUrl] = useState<string | null>(null);
	const [contractDocumentExceeded, setContractDocumentExceeded] =
		useState<boolean>(false);

	const fileInputRef = useRef<HTMLInputElement>(null);

	const { data, setData, errors, post, reset, processing } =
		useForm<CooperativeContractForm>({
			app_id: approved_proposal.app_id,
			code: approved_proposal.code,
			initiator_name: approved_proposal.initiator_name,
			cooperation_name: approved_proposal.cooperation_name,
			partner_name: approved_proposal.partner_name,
			cooperation_area: approved_proposal.cooperation_area,
			cooperation_activity: approved_proposal.cooperation_activity,
			finalization_deadline: undefined,
			cooperation_scope: approved_proposal.cooperation_scope,
			cooperation_period_in_numeric:
				approved_proposal.cooperation_period_in_numeric,
			cooperation_period_in_text: approved_proposal.cooperation_period_in_text,
			start_contract: undefined,
			end_contract: undefined,
			undersigned_parties_from_university: "",
			university_position: "",
			undersigned_parties_from_partner: "",
			partner_position: "",
			draft_contract: approved_proposal.draft_contract ?? undefined,
			contract_type: approved_proposal.contract_type,
			funding_type: approved_proposal.funding_type,
			cooperation_value: approved_proposal.cooperation_value,
			partners: approved_proposal.partners,
			payment_terms: [
				{
					app_id: uuidv4(),
					amount: "",
					due_date: undefined,
				},
			],
		});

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

	function setDisabledFinalizationDeadline(date: Date) {
		return date < new Date(new Date().setHours(0, 0, 0, 0));
	}

	function setDisabledStartDate(date: Date) {
		if (data.finalization_deadline) {
			return date <= data.finalization_deadline;
		}
	}

	function setDisabledEndDate(date: Date) {
		if (data.start_contract) {
			return date <= data.start_contract;
		}
	}

	const [openStates, setOpenStates] = useState<Record<string, boolean>>(() =>
		data.payment_terms.reduce<Record<string, boolean>>((acc, d) => {
			acc[d.app_id] = false;
			return acc;
		}, {}),
	);

	const [openStatesDesktop, setOpenStatesDesktop] = useState<
		Record<string, boolean>
	>(() =>
		data.payment_terms.reduce<Record<string, boolean>>((acc, d) => {
			acc[d.app_id] = false;
			return acc;
		}, {}),
	);

	const setOpenById = (id: string, val: boolean) =>
		setOpenStates((prev) => ({ ...prev, [id]: val }));

	const setOpenByIdDesktop = (id: string, val: boolean) =>
		setOpenStatesDesktop((prev) => ({ ...prev, [id]: val }));

	function handlePaymentTermChange<K extends keyof Omit<PaymentTerms, "id">>(
		id: string,
		field: K,
		value: PaymentTerms[K],
	) {
		const updated = data.payment_terms.map((payment) =>
			payment.app_id === id ? { ...payment, [field]: value } : payment,
		);
		setData("payment_terms", updated);
	}

	const addTermPayment = () => {
		const newPaymentTerm: PaymentTerms = {
			app_id: uuidv4(),
			amount: "",
			due_date: undefined,
		};
		setData("payment_terms", [...data.payment_terms, newPaymentTerm]);
		setOpenStates((prev) => ({ ...prev, [newPaymentTerm.app_id]: false }));
	};

	const addTermPaymentDesktop = () => {
		const newPaymentTerm: PaymentTerms = {
			app_id: uuidv4(),
			amount: "",
			due_date: undefined,
		};
		setData("payment_terms", [...data.payment_terms, newPaymentTerm]);
		setOpenStatesDesktop((prev) => ({
			...prev,
			[newPaymentTerm.app_id]: false,
		}));
	};

	const removeDocument = (id: string) => {
		setData(
			"payment_terms",
			data.payment_terms.filter((d) => d.app_id !== id),
		);
		setOpenStates((prev) => {
			const copy = { ...prev };
			delete copy[id];
			return copy;
		});
	};

	const removeDocumentDesktop = (id: string) => {
		setData(
			"payment_terms",
			data.payment_terms.filter((d) => d.app_id !== id),
		);
		setOpenStatesDesktop((prev) => {
			const copy = { ...prev };
			delete copy[id];
			return copy;
		});
	};

	const today = new Date();
	const startMonth = new Date(today.getFullYear(), today.getMonth());

	const endMonth = new Date(today.getFullYear() + 10, today.getMonth());

	function submit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		post("/cooperative-contract/add", {
			preserveScroll: false,
			onError: (e) => {
				setOpenConfirmation(false);
			},
		});
	}

	return (
		<div>
			<MobileLayout>
				<div className="relative z-20 flex items-center justify-center lg:hidden">
					<div className="absolute inset-x-0 top-10 gap-4 space-y-6 overflow-auto pb-10 font-inter">
						<CustomHeader
							name="Kontrak Kerjasama"
							href={`/proposal-submission/${approved_proposal.app_id}`}
						/>

						<div className="space-y-[15px] px-5">
							<CustomCard className="space-y-4 bg-green-pale py-[18px] shadow-green-card">
								<div className="flex flex-wrap justify-between">
									<div>
										<p className="text-xs text-soft-gray">ID Pengajuan</p>
										<p className="text-sm">{approved_proposal.code}</p>
									</div>
									<div className="my-auto">
										<Link
											href={`/proposal-submission/${approved_proposal.app_id}/preview`}
											prefetch="click"
										>
											<CustomButton
												text="Lihat Usulan"
												variant={"outline_ui"}
												useRightIcon
												className="border border-dallas-green-hover bg-green-pale font-semibold text-dallas-green-hover hover:bg-green-pale hover:text-dallas-green-hover"
											/>
										</Link>
									</div>
								</div>
								<div>
									<p className="text-xs text-soft-gray">Perihal Kerja Sama</p>
									<p className="text-lg font-medium text-dallas-green">
										{approved_proposal.cooperation_name}
									</p>
								</div>
								<div className="grid grid-cols-2">
									<div>
										<p className="text-xs text-soft-gray">Perihal Kerja Sama</p>
										<p className="text-sm">
											{approved_proposal.cooperation_area}
										</p>
									</div>
									<div>
										<p className="text-xs text-soft-gray">Aktifitas</p>
										<p className="text-sm">
											{approved_proposal.cooperation_activity}
										</p>
									</div>
								</div>
								<div className="grid grid-cols-2 gap-4">
									<div>
										<p className="text-xs text-soft-gray">Inisiator</p>
										<p className="text-sm">
											{approved_proposal.initiator_name}
										</p>
									</div>
									<div className="flex flex-col">
										<p className="text-xs text-soft-gray">Email</p>
										<p className="text-sm break-all overflow-hidden line-clamp-2">
											{approved_proposal.partners?.[0].email}
										</p>
									</div>
								</div>
								<div>
									<p className="text-xs text-soft-gray">Mitra</p>
									<p className="w-44 truncate text-sm">
										{approved_proposal.partners?.[0].partner_name}
									</p>
								</div>
							</CustomCard>
						</div>

						<form onSubmit={submit} className="space-y-10" id="contract-form">
							{/* PROPOSAL INFORMATION ========================================================================== */}
							<div className="space-y-4">
								<FormSection name="Kontrak" />
								<div className="space-y-6 px-8">
									<CustomLabelInput
										labelID="cooperation-name"
										labelName="Perihal Kerja Sama"
										inputID="cooperation-name"
										onChangeInput={(e) =>
											setData("cooperation_name", e.target.value)
										}
										defaultValue={approved_proposal.cooperation_name}
									>
										{errors.cooperation_name && (
											<p className="text-xs text-red-500">silahkan isi</p>
										)}
									</CustomLabelInput>
									<div className="flex w-full gap-8">
										<CustomSelectbox
											disabled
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
										/>

										<CustomSelectbox
											labelID="cooperation-activity"
											labelName="Aktifitas"
											selectID="cooperation-activity"
											onValueChange={(e) => {
												setData("cooperation_activity", e);
											}}
											defaultValue={data.cooperation_activity}
											items={activities}
											disabled
										/>
									</div>

									<CustomDatepicker
										labelID="finalization-deadline"
										labelName="Batas Finalisasi"
										open={openFinalizationDeadline}
										setOpen={setOpenFinalizationDeadline}
										dateID="finalization-deadline"
										useDefaultIcon={false}
										disabled={(date) =>
											setDisabledFinalizationDeadline(date) as boolean
										}
										dateName={
											data.finalization_deadline
												? typeof data.finalization_deadline === "string"
													? data.finalization_deadline
													: (
															data.finalization_deadline as Date
														).toLocaleDateString()
												: "Pilih Tanggal"
										}
										selected={
											typeof data.finalization_deadline === "string"
												? data.finalization_deadline
													? new Date(data.finalization_deadline)
													: undefined
												: data.finalization_deadline
										}
										onSelect={(date) => {
											setData("finalization_deadline", date);
											setData("start_contract", undefined);
											setData("end_contract", undefined);
											setOpenFinalizationDeadline(false);
										}}
										startMonth={startMonth}
										endMonth={endMonth}
									>
										{errors.finalization_deadline && (
											<p className="text-xs text-red-500">silahkan isi</p>
										)}
									</CustomDatepicker>

									<CustomTextarea
										labelID="cooperation-scope"
										labelName="Ruang Lingkup"
										inputID="cooperation-scope"
										onChangeInput={(e) =>
											setData("cooperation_scope", e.target.value)
										}
										defaultValue={approved_proposal.cooperation_scope}
									>
										{errors.cooperation_scope && (
											<p className="text-xs text-red-500">silahkan isi</p>
										)}
									</CustomTextarea>
								</div>
							</div>

							{/* CONTRACT PERIOD INFORMATION ========================================================================== */}
							<div className="space-y-4">
								<FormSection name="Periode Kerja Sama" />
								<div className="space-y-6 px-8">
									<div className="flex gap-4">
										<CustomLabelInput
											labelID="cooperation-period-numeric"
											labelName="Periode"
											inputID="cooperation-period-numeric"
											onChangeInput={(e) =>
												setData("cooperation_period_in_numeric", e.target.value)
											}
											defaultValue={
												approved_proposal.cooperation_period_in_numeric
											}
										>
											{errors.cooperation_period_in_numeric && (
												<p className="text-xs text-red-500">silahkan isi</p>
											)}
										</CustomLabelInput>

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
											hidden
											className="mt-[13px]"
											defaultValue={
												approved_proposal.cooperation_period_in_text
											}
										/>
									</div>
									<CustomDatepicker
										labelID="start-contract"
										labelName="Mulai Kontrak"
										open={openStartContract}
										setOpen={setOpenStartContract}
										dateID="start-contract"
										useDefaultIcon={false}
										disabled={(date) => setDisabledStartDate(date) as boolean}
										disabledPopover={data.finalization_deadline === undefined}
										dateName={
											data.start_contract
												? typeof data.start_contract === "string"
													? data.start_contract
													: (data.start_contract as Date).toLocaleDateString()
												: "Pilih Tanggal"
										}
										selected={
											typeof data.start_contract === "string"
												? data.start_contract
													? new Date(data.start_contract)
													: undefined
												: data.start_contract
										}
										onSelect={(date) => {
											setData("start_contract", date);
											setData("end_contract", undefined);
											setOpenStartContract(false);
										}}
										month={
											data.start_contract === undefined
												? new Date()
												: new Date(data.start_contract)
										}
										startMonth={startMonth}
										endMonth={endMonth}
										onMonthChange={(data) => setData("start_contract", data)}
									>
										{errors.start_contract && (
											<p className="text-xs text-red-500">silahkan isi</p>
										)}
									</CustomDatepicker>
									<CustomDatepicker
										labelID="end-contract"
										labelName="Selesai Kontrak"
										open={openEndContract}
										setOpen={setOpenEndContract}
										dateID="end-contract"
										useDefaultIcon={false}
										disabledPopover={data.start_contract === undefined}
										disabled={(date) => setDisabledEndDate(date) as boolean}
										dateName={
											data.end_contract
												? typeof data.end_contract === "string"
													? data.end_contract
													: (data.end_contract as Date).toLocaleDateString()
												: "Pilih Tanggal"
										}
										selected={
											typeof data.end_contract === "string"
												? data.end_contract
													? new Date(data.end_contract)
													: undefined
												: data.end_contract
										}
										onSelect={(date) => {
											setData("end_contract", date);
											setOpenEndContract(false);
										}}
										startMonth={startMonth}
										endMonth={endMonth}
										month={
											data.end_contract === undefined
												? new Date()
												: new Date(data.end_contract)
										}
										onMonthChange={(data) => setData("end_contract", data)}
									>
										{errors.end_contract && (
											<p className="text-xs text-red-500">silahkan isi</p>
										)}
									</CustomDatepicker>
								</div>
							</div>

							{/* PIC INFORMATION ========================================================================== */}
							<div className="space-y-4">
								<FormSection name="Penanggung Jawab" />
								<div className="space-y-6 px-8">
									<p className="font-quicksand font-bold text-blue-process">
										Civitas UI
									</p>
									<div className="flex w-full gap-4">
										<CustomLabelInput
											labelID="civitas-name"
											labelName="Yang bertanda tangan"
											inputID="civitas-name"
											onChangeInput={(e) =>
												setData(
													"undersigned_parties_from_university",
													e.target.value,
												)
											}
											defaultValue={
												approved_proposal.undersigned_parties_from_university
											}
										>
											{errors.undersigned_parties_from_university && (
												<p className="text-xs text-red-500">silahkan isi</p>
											)}
										</CustomLabelInput>
										<CustomLabelInput
											labelID="civitas-occupation-name"
											labelName="Jabatan"
											inputID="civitas-occupation-name"
											onChangeInput={(e) =>
												setData("university_position", e.target.value)
											}
											defaultValue={approved_proposal.university_position}
											className="w-full"
										>
											{errors.university_position && (
												<p className="text-xs text-red-500">silahkan isi</p>
											)}
										</CustomLabelInput>
									</div>
								</div>
								<div className="space-y-6 px-8">
									<p className="font-quicksand font-bold text-blue-process">
										Mitra
									</p>
									<div className="flex w-full gap-4">
										<CustomLabelInput
											labelID="partner-name"
											labelName="Yang bertanda tangan"
											inputID="partner-name"
											onChangeInput={(e) =>
												setData(
													"undersigned_parties_from_partner",
													e.target.value,
												)
											}
											defaultValue={
												approved_proposal.undersigned_parties_from_partner
											}
										>
											{errors.undersigned_parties_from_partner && (
												<p className="text-xs text-red-500">silahkan isi</p>
											)}
										</CustomLabelInput>
										<CustomLabelInput
											labelID="partner-occupation"
											labelName="Jabatan"
											inputID="partner-occupation"
											onChangeInput={(e) =>
												setData("partner_position", e.target.value)
											}
											defaultValue={approved_proposal.partner_position}
											className="w-full"
										>
											{errors.partner_position && (
												<p className="text-xs text-red-500">silahkan isi</p>
											)}
										</CustomLabelInput>
									</div>
								</div>
							</div>

							{/* FUND INFORMATION ========================================================================== */}
							<div className="space-y-4">
								<FormSection name="Pendanaan" />
								<div className="space-y-6 px-8">
									<div className="flex w-full gap-8">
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
										/>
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
											defaultValue={data.funding_type}
											onValueChange={(e) => {
												setData("funding_type", e);

												if (e === "Non Nominal") {
													setData("cooperation_value", "");
													reset("payment_terms");
													setData("payment_terms", [
														{
															app_id: uuidv4(),
															amount: "",
															due_date: undefined,
														},
													]);
												}
											}}
										/>
									</div>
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
									<div className="flex gap-2 w-full">
										<div className="w-full">
											{data.draft_contract === undefined ||
											data.draft_contract === null ? (
												<div className="space-y-2 font-inter">
													<button
														type="button"
														onClick={() => fileInputRef?.current?.click()}
														className="flex w-full items-center justify-center gap-4 rounded-[20px] border border-dashed border-gray-lite px-4 py-5"
													>
														<img src="/upload.svg" alt="Upload Icon" />
														<p className="text-sm text-gray-lite">
															Draft Kontrak
														</p>
														<input
															type="file"
															hidden
															ref={fileInputRef}
															accept=".pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
															onChange={(e) => {
																const file = e.target?.files?.[0];
																const maximumSize = 10485760; // 10MB
																if (file && file.size > maximumSize) {
																	e.target.value = "";
																	setContractDocumentExceeded(true);
																	return;
																}
																setContractDocumentExceeded(false);
																setData("draft_contract", file);
																setFileUrl(URL.createObjectURL(file as Blob));
															}}
														/>
													</button>
													<p className="text-center text-[10px] text-gray-lite italic">
														Ukuran file maksimal 10MB, file yang dapat diupload,
														PDF/DOC
													</p>
												</div>
											) : (
												<a
													href={fileUrl as string}
													target="_blank"
													rel="noreferrer"
												>
													<CustomFilePreview>
														<div>
															<p className="text-sm text-soft-gray">
																Draft Kontrak
															</p>
															<p className="text-meteorite">
																{data?.draft_contract?.name}
															</p>
														</div>
													</CustomFilePreview>
												</a>
											)}
											{errors.draft_contract && (
												<p className="text-xs text-red-500">silahkan pilih</p>
											)}
											{contractDocumentExceeded && (
												<p className="text-xs text-red-500 text-center">
													Ukuran file tidak boleh lebih dari 10MB
												</p>
											)}
										</div>

										{data.draft_contract && (
											<button
												type="button"
												onClick={() => {
													if (fileUrl) {
														URL.revokeObjectURL(fileUrl);
														setFileUrl(null);
													}
													setData("draft_contract", undefined);
												}}
											>
												<img src="/trash.svg" alt="Trash Icon" />
											</button>
										)}
									</div>
								</div>
							</div>

							{/* PAYMENT TERM INFORMATION ========================================================================== */}
							{data.funding_type === "Nominal" && (
								<div className="space-y-4">
									<FormSection name="Term Pembayaran" />
									<div className="space-y-4 px-4">
										{data.payment_terms.map((paymentTerm, index) => (
											<CustomCard
												key={paymentTerm.app_id}
												className="space-y-4 bg-blue-pale"
											>
												<div className="flex justify-between rounded-[80px] bg-purple-lite px-5 py-2.5">
													<p className="font-quicksand text-sm font-bold">
														Termin {index + 1}
													</p>
													<button
														type="button"
														className="font-quicksand text-xs font-bold text-warm-red"
														onClick={() => removeDocument(paymentTerm.app_id)}
													>
														Hapus
													</button>
												</div>
												<div className="flex gap-4">
													<CustomCurrencyInput
														labelID={`amount ${index + 1}`}
														labelName="Jumlah"
														inputID={`amount ${index + 1}`}
														onValueChange={(e) => {
															handlePaymentTermChange(
																paymentTerm.app_id,
																"amount",
																e as string,
															);
														}} // val is unformatted string number
														className="w-full pt-2.5"
													>
														{errors[`payment_terms.${index}.amount`] && (
															<p className="text-xs text-red-500">
																silahkan isi
															</p>
														)}
													</CustomCurrencyInput>

													<CustomDatepicker
														labelID={`due-date ${index + 1}`}
														labelName="Jatuh Tempo"
														open={!!openStates[paymentTerm.app_id]}
														setOpen={(isOpen) =>
															setOpenById(paymentTerm.app_id, isOpen as boolean)
														}
														dateID={`due-date ${index + 1}`}
														useDefaultIcon={false}
														dateName={
															paymentTerm.due_date
																? format(paymentTerm.due_date, "dd/MM/yyyy")
																: "Pilih"
														}
														disabled={(date) =>
															date < new Date(new Date().setHours(0, 0, 0, 0))
														}
														selected={paymentTerm.due_date ?? undefined}
														onSelect={(value) => {
															handlePaymentTermChange(
																paymentTerm.app_id,
																"due_date",
																value ?? undefined,
															);
															setOpenById(paymentTerm.app_id, false);
														}}
													>
														{errors[`payment_terms.${index}.due_date`] && (
															<p className="text-xs text-red-500">
																silahkan pilih
															</p>
														)}
													</CustomDatepicker>
												</div>
											</CustomCard>
										))}

										<CustomButton
											variant="outline_ui"
											text="+ Tambah Termin"
											type="button"
											onClick={addTermPayment}
										/>
										{errors.payment_terms && (
											<p className="text-xs text-red-500">
												silahkan isi pembayaran
											</p>
										)}
									</div>
								</div>
							)}

							<div className="px-4 text-center">
								<p className="font-inter text-sm text-meteorite">
									Pastikan data yang Anda masukan sudah sesuai sebelum menyimpan
									kontrak Kerja sama.
								</p>
								<div className="flex gap-4 pt-4">
									<CustomButton
										text="Batal"
										variant="secondary_ui"
										onClick={() => setOpenContractConfirmation(true)}
									/>
									<CustomButton
										text="Simpan"
										variant="primary_ui"
										type="button"
										onClick={() => setOpenConfirmation(true)}
										className="bg-dallas-green hover:bg-dallas-green"
									/>
								</div>
							</div>
						</form>
						{/* ============================= CONTRACT CONFIRMATION DIALOG ============================= */}
						<Dialog
							open={openContractConfirmation}
							onOpenChange={setOpenContractConfirmation}
						>
							<DialogContent className="max-h-[550px] w-[430px] overflow-y-auto rounded-2xl border-none sm:max-w-[430px] [&>button]:hidden pt-0">
								<DialogHeader>
									<DialogTitle hidden />
									<DialogDescription hidden />
								</DialogHeader>

								<div className="space-y-8">
									<div className="flex justify-center items-center flex-col gap-4">
										<img
											src="/warning-dialog.svg"
											alt="Warning Confirmation Icon"
										/>
										<p className="text-meteorite font-medium text-center">
											Batalkan Proses Kontrak Kerja Sama ini?
										</p>
									</div>
									<div className="flex gap-4">
										<Link
											className="w-full"
											preserveScroll={true}
											href={`/proposal-submission/${approved_proposal.app_id}`}
										>
											<CustomButton
												text="Ya, Batalkan"
												className="bg-mist-grey text-soft-gray font-semibold hover:bg-mist-grey"
												variant={"primary_ui"}
											/>
										</Link>
										<CustomButton
											text="Tidak, Lanjutkan"
											className="bg-yellow-golden hover:bg-yellow-golden"
											variant={"primary_ui"}
											onClick={() => setOpenContractConfirmation(false)}
										/>
									</div>
								</div>
							</DialogContent>
						</Dialog>

						<Dialog open={openConfirmation} onOpenChange={setOpenConfirmation}>
							<DialogContent className="w-[400px] rounded-2xl border-none px-4 sm:max-w-[400px] [&>button]:hidden">
								<DialogHeader hidden>
									<DialogTitle hidden />
									<DialogDescription hidden />
								</DialogHeader>
								<div className="space-y-8">
									<div className="flex flex-col items-center justify-center">
										<img
											src="/green-confirm.svg"
											alt="Green Confirmation Icon"
										/>
										<p className="text-center font-medium text-meteorite">
											Simpan Data Kontrak Kerja Sama ini ?
										</p>
									</div>
									<div className="flex w-full gap-2">
										<CustomButton
											text="Tidak"
											variant="primary_ui"
											type="button"
											disabled={processing}
											onClick={() => setOpenConfirmation(false)}
											className="bg-mist-grey text-soft-gray hover:bg-mist-grey"
										/>
										<CustomButton
											text={
												processing ? "Kontrak sedang dibuat.." : "Ya, Simpan"
											}
											variant="primary_ui"
											type="submit"
											onClick={() => submit}
											form="contract-form"
											disabled={processing}
											className="bg-dallas-green-hover hover:bg-dallas-green-hover"
										/>
									</div>
								</div>
							</DialogContent>
						</Dialog>
					</div>
				</div>
			</MobileLayout>
			<DesktopLayout>
				<div className="flex flex-col gap-8 px-[180px] pt-10 pb-40">
					<div>
						<CustomBreadcrumbDesktop
							text="Pengajuan"
							className="text-blue-process"
							href={`/proposal-submission/${approved_proposal.app_id}`}
						/>
						<p className="font-quicksand text-2xl font-bold text-blue-ui-dark">
							Kontrak Kerjasama
						</p>
					</div>

					<div className="space-y-[15px]">
						<CustomCard className="space-y-4 bg-green-pale py-[18px] shadow-green-card">
							<div className="flex flex-wrap justify-between">
								<div>
									<p className="text-xs text-soft-gray">ID Pengajuan</p>
									<p className="text-sm">{approved_proposal.code}</p>
								</div>
								<div className="my-auto">
									<Link
										href={`/proposal-submission/${approved_proposal.app_id}/preview`}
										prefetch="click"
									>
										<CustomButton
											text="Lihat Usulan"
											variant={"outline_ui"}
											useRightIcon
											className="border border-dallas-green-hover bg-green-pale font-semibold text-dallas-green-hover hover:bg-green-pale hover:text-dallas-green-hover cursor-pointer"
										/>
									</Link>
								</div>
							</div>
							<div>
								<p className="text-xs text-soft-gray">Perihal Kerja Sama</p>
								<p className="text-lg font-medium text-dallas-green">
									{approved_proposal.cooperation_name}
								</p>
							</div>
							<div className="grid grid-cols-2">
								<div>
									<p className="text-xs text-soft-gray">Perihal Kerja Sama</p>
									<p className="text-sm">
										{approved_proposal.cooperation_area}
									</p>
								</div>
								<div>
									<p className="text-xs text-soft-gray">Aktifitas</p>
									<p className="text-sm">
										{approved_proposal.cooperation_activity}
									</p>
								</div>
							</div>
							<div className="grid grid-cols-2">
								<div>
									<p className="text-xs text-soft-gray">Inisiator</p>
									<p className="text-sm">{approved_proposal.initiator_name}</p>
								</div>
								<div>
									<p className="text-xs text-soft-gray">Email</p>
									<p className="truncate text-sm">
										{approved_proposal.partners?.[0].email}
									</p>
								</div>
							</div>
							<div>
								<p className="text-xs text-soft-gray">Mitra</p>
								<p className="w-44 truncate text-sm">
									{approved_proposal.partners?.[0].partner_name}
								</p>
							</div>
						</CustomCard>
					</div>

					<form onSubmit={submit} className="space-y-10" id="contract-form">
						{/* PROPOSAL INFORMATION ========================================================================== */}
						<div className="space-y-6 px-5 pt-[15px] pb-8 shadow-card rounded-[15px] bg-white">
							<FormSection name="Kontrak" className="px-0" />
							<div className="space-y-6 px-3">
								<CustomLabelInput
									labelID="cooperation-name"
									labelName="Perihal Kerja Sama"
									inputID="cooperation-name"
									onChangeInput={(e) =>
										setData("cooperation_name", e.target.value)
									}
									defaultValue={approved_proposal.cooperation_name}
								>
									{errors.cooperation_name && (
										<p className="text-xs text-red-500">silahkan isi</p>
									)}
								</CustomLabelInput>
								<div className="flex w-full gap-8">
									<CustomSelectbox
										disabled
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
									/>

									<CustomSelectbox
										labelID="cooperation-activity"
										labelName="Aktifitas"
										selectID="cooperation-activity"
										onValueChange={(e) => {
											setData("cooperation_activity", e);
										}}
										defaultValue={data.cooperation_activity}
										items={activities}
										disabled
									/>
								</div>

								<CustomDatepicker
									labelID="finalization-deadline"
									labelName="Batas Finalisasi"
									open={openFinalizationDeadlineDesktop}
									setOpen={setOpenFinalizationDeadlineDesktop}
									dateID="finalization-deadline"
									useDefaultIcon={false}
									disabled={(date) =>
										setDisabledFinalizationDeadline(date) as boolean
									}
									dateName={
										data.finalization_deadline
											? typeof data.finalization_deadline === "string"
												? data.finalization_deadline
												: (
														data.finalization_deadline as Date
													).toLocaleDateString()
											: "Pilih Tanggal"
									}
									selected={
										typeof data.finalization_deadline === "string"
											? data.finalization_deadline
												? new Date(data.finalization_deadline)
												: undefined
											: data.finalization_deadline
									}
									onSelect={(date) => {
										setData("finalization_deadline", date);
										setData("start_contract", undefined);
										setData("end_contract", undefined);
										setOpenFinalizationDeadlineDesktop(false);
									}}
									startMonth={startMonth}
									endMonth={endMonth}
								>
									{errors.finalization_deadline && (
										<p className="text-xs text-red-500">silahkan isi</p>
									)}
								</CustomDatepicker>

								<CustomTextarea
									labelID="cooperation-scope"
									labelName="Ruang Lingkup"
									inputID="cooperation-scope"
									onChangeInput={(e) =>
										setData("cooperation_scope", e.target.value)
									}
									defaultValue={approved_proposal.cooperation_scope}
								>
									{errors.cooperation_scope && (
										<p className="text-xs text-red-500">silahkan isi</p>
									)}
								</CustomTextarea>
							</div>
						</div>

						{/* CONTRACT PERIOD INFORMATION ========================================================================== */}
						<div className="space-y-6 px-5 pt-[15px] pb-8 shadow-card rounded-[15px] bg-white">
							<FormSection name="Periode Kerja Sama" className="px-0" />
							<div className="space-y-6 px-3">
								<div className="flex gap-4">
									<CustomLabelInput
										labelID="cooperation-period-numeric"
										labelName="Periode"
										inputID="cooperation-period-numeric"
										onChangeInput={(e) =>
											setData("cooperation_period_in_numeric", e.target.value)
										}
										defaultValue={
											approved_proposal.cooperation_period_in_numeric
										}
									>
										{errors.cooperation_period_in_numeric && (
											<p className="text-xs text-red-500">silahkan isi</p>
										)}
									</CustomLabelInput>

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
										hidden
										className="mt-[13px]"
										defaultValue={approved_proposal.cooperation_period_in_text}
									/>
								</div>
								<CustomDatepicker
									labelID="start-contract"
									labelName="Mulai Kontrak"
									open={openStartContractDesktop}
									setOpen={setOpenStartContractDesktop}
									dateID="start-contract"
									useDefaultIcon={false}
									disabled={(date) => setDisabledStartDate(date) as boolean}
									disabledPopover={data.finalization_deadline === undefined}
									dateName={
										data.start_contract
											? typeof data.start_contract === "string"
												? data.start_contract
												: (data.start_contract as Date).toLocaleDateString()
											: "Pilih Tanggal"
									}
									selected={
										typeof data.start_contract === "string"
											? data.start_contract
												? new Date(data.start_contract)
												: undefined
											: data.start_contract
									}
									onSelect={(date) => {
										setData("start_contract", date);
										setData("end_contract", undefined);
										setOpenStartContractDesktop(false);
									}}
									month={
										data.start_contract === undefined
											? new Date()
											: new Date(data.start_contract)
									}
									startMonth={startMonth}
									endMonth={endMonth}
									onMonthChange={(data) => setData("start_contract", data)}
								>
									{errors.start_contract && (
										<p className="text-xs text-red-500">silahkan isi</p>
									)}
								</CustomDatepicker>
								<CustomDatepicker
									labelID="end-contract"
									labelName="Selesai Kontrak"
									open={openEndContractDesktop}
									setOpen={setOpenEndContractDesktop}
									dateID="end-contract"
									useDefaultIcon={false}
									disabledPopover={data.start_contract === undefined}
									disabled={(date) => setDisabledEndDate(date) as boolean}
									dateName={
										data.end_contract
											? typeof data.end_contract === "string"
												? data.end_contract
												: (data.end_contract as Date).toLocaleDateString()
											: "Pilih Tanggal"
									}
									selected={
										typeof data.end_contract === "string"
											? data.end_contract
												? new Date(data.end_contract)
												: undefined
											: data.end_contract
									}
									onSelect={(date) => {
										setData("end_contract", date);
										setOpenEndContractDesktop(false);
									}}
									startMonth={startMonth}
									endMonth={endMonth}
									month={
										data.end_contract === undefined
											? new Date()
											: new Date(data.end_contract)
									}
									onMonthChange={(data) => setData("end_contract", data)}
								>
									{errors.end_contract && (
										<p className="text-xs text-red-500">silahkan isi</p>
									)}
								</CustomDatepicker>
							</div>
						</div>

						{/* PIC INFORMATION ========================================================================== */}
						<div className="space-y-6 px-5 pt-[15px] pb-8 shadow-card rounded-[15px] bg-white">
							<FormSection name="Penanggung Jawab" className="px-0" />
							<div className="space-y-6 px-8">
								<p className="font-quicksand font-bold text-blue-process">
									Civitas UI
								</p>
								<div className="flex w-full gap-4">
									<CustomLabelInput
										labelID="civitas-name"
										labelName="Yang bertanda tangan"
										inputID="civitas-name"
										onChangeInput={(e) =>
											setData(
												"undersigned_parties_from_university",
												e.target.value,
											)
										}
										defaultValue={
											approved_proposal.undersigned_parties_from_university
										}
									>
										{errors.undersigned_parties_from_university && (
											<p className="text-xs text-red-500">silahkan isi</p>
										)}
									</CustomLabelInput>
									<CustomLabelInput
										labelID="civitas-occupation-name"
										labelName="Jabatan"
										inputID="civitas-occupation-name"
										onChangeInput={(e) =>
											setData("university_position", e.target.value)
										}
										defaultValue={approved_proposal.university_position}
										className="w-full"
									>
										{errors.university_position && (
											<p className="text-xs text-red-500">silahkan isi</p>
										)}
									</CustomLabelInput>
								</div>
							</div>
							<div className="space-y-6 px-8">
								<p className="font-quicksand font-bold text-blue-process">
									Mitra
								</p>
								<div className="flex w-full gap-4">
									<CustomLabelInput
										labelID="partner-name"
										labelName="Yang bertanda tangan"
										inputID="partner-name"
										onChangeInput={(e) =>
											setData(
												"undersigned_parties_from_partner",
												e.target.value,
											)
										}
										defaultValue={
											approved_proposal.undersigned_parties_from_partner
										}
									>
										{errors.undersigned_parties_from_partner && (
											<p className="text-xs text-red-500">silahkan isi</p>
										)}
									</CustomLabelInput>
									<CustomLabelInput
										labelID="partner-occupation"
										labelName="Jabatan"
										inputID="partner-occupation"
										onChangeInput={(e) =>
											setData("partner_position", e.target.value)
										}
										defaultValue={approved_proposal.partner_position}
										className="w-full"
									>
										{errors.partner_position && (
											<p className="text-xs text-red-500">silahkan isi</p>
										)}
									</CustomLabelInput>
								</div>
							</div>
						</div>

						{/* FUND INFORMATION ========================================================================== */}
						<div className="space-y-6 px-5 pt-[15px] pb-8 shadow-card rounded-[15px] bg-white">
							<FormSection name="Pendanaan" className="px-0" />
							<div className="space-y-6 px-3">
								<div className="flex w-full gap-8">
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
									/>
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
										defaultValue={data.funding_type}
										onValueChange={(e) => {
											setData("funding_type", e);

											if (e === "Non Nominal") {
												setData("cooperation_value", "");
												reset("payment_terms");
												setData("payment_terms", [
													{
														app_id: uuidv4(),
														amount: "",
														due_date: undefined,
													},
												]);
											}
										}}
									/>
								</div>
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
								<div className="flex gap-4">
									<div className="flex gap-2 w-full">
										<div className="w-full">
											{data.draft_contract === undefined ||
											data.draft_contract === null ? (
												<div className="space-y-2 font-inter">
													<button
														type="button"
														onClick={() => fileInputRef?.current?.click()}
														className="flex w-full items-center justify-center gap-4 rounded-[20px] border border-dashed border-gray-lite px-4 py-5"
													>
														<img src="/upload.svg" alt="Upload Icon" />
														<p className="text-sm text-gray-lite">
															Draft Kontrak
														</p>
														<input
															type="file"
															hidden
															ref={fileInputRef}
															accept=".pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
															onChange={(e) => {
																const file = e.target?.files?.[0];
																const maximumSize = 10485760; // 10MB
																if (file && file.size > maximumSize) {
																	e.target.value = "";
																	setContractDocumentExceeded(true);
																	return;
																}
																setContractDocumentExceeded(false);
																setData("draft_contract", file);
																setFileUrl(URL.createObjectURL(file as Blob));
															}}
														/>
													</button>
													<p className="text-center text-[10px] text-gray-lite italic">
														Ukuran file maksimal 10MB, file yang dapat diupload,
														PDF/DOC
													</p>
												</div>
											) : (
												<a
													href={fileUrl as string}
													target="_blank"
													rel="noreferrer"
												>
													<CustomFilePreview>
														<div>
															<p className="text-sm text-soft-gray">
																Draft Kontrak
															</p>
															<p className="text-meteorite">
																{data?.draft_contract?.name}
															</p>
														</div>
													</CustomFilePreview>
												</a>
											)}
											{errors.draft_contract && (
												<p className="text-xs text-red-500">silahkan pilih</p>
											)}
											{contractDocumentExceeded && (
												<p className="text-xs text-red-500 text-center">
													Ukuran file tidak boleh lebih dari 10MB
												</p>
											)}
										</div>

										{data.draft_contract && (
											<button
												type="button"
												onClick={() => {
													if (fileUrl) {
														URL.revokeObjectURL(fileUrl);
														setFileUrl(null);
													}
													setData("draft_contract", undefined);
												}}
											>
												<img src="/trash.svg" alt="Trash Icon" />
											</button>
										)}
									</div>
								</div>
							</div>
						</div>

						{/* PAYMENT TERM INFORMATION ========================================================================== */}
						{data.funding_type === "Nominal" && (
							<div className="space-y-4">
								<FormSection name="Term Pembayaran" />
								<div className="space-y-4 px-4">
									{data.payment_terms.map((paymentTerm, index) => (
										<CustomCard
											key={paymentTerm.app_id}
											className="space-y-4 bg-blue-pale"
										>
											<div className="flex justify-between rounded-[80px] bg-purple-lite px-5 py-2.5">
												<p className="font-quicksand text-sm font-bold">
													Termin {index + 1}
												</p>
												<button
													type="button"
													className="font-quicksand text-xs font-bold text-warm-red"
													onClick={() =>
														removeDocumentDesktop(paymentTerm.app_id)
													}
												>
													Hapus
												</button>
											</div>
											<div className="flex gap-4">
												<CustomCurrencyInput
													labelID={`amount ${index + 1}`}
													labelName="Jumlah"
													inputID={`amount ${index + 1}`}
													onValueChange={(e) => {
														handlePaymentTermChange(
															paymentTerm.app_id,
															"amount",
															e as string,
														);
													}} // val is unformatted string number
													className="w-full pt-2.5"
												>
													{errors[`payment_terms.${index}.amount`] && (
														<p className="text-xs text-red-500">silahkan isi</p>
													)}
												</CustomCurrencyInput>

												<CustomDatepicker
													labelID={`due-date ${index + 1}`}
													labelName="Jatuh Tempo"
													open={!!openStatesDesktop[paymentTerm.app_id]}
													setOpen={(isOpen) =>
														setOpenByIdDesktop(
															paymentTerm.app_id,
															isOpen as boolean,
														)
													}
													dateID={`due-date ${index + 1}`}
													useDefaultIcon={false}
													dateName={
														paymentTerm.due_date
															? format(paymentTerm.due_date, "dd/MM/yyyy")
															: "Pilih"
													}
													disabled={(date) =>
														date < new Date(new Date().setHours(0, 0, 0, 0))
													}
													selected={paymentTerm.due_date ?? undefined}
													onSelect={(value) => {
														handlePaymentTermChange(
															paymentTerm.app_id,
															"due_date",
															value ?? undefined,
														);
														setOpenByIdDesktop(paymentTerm.app_id, false);
													}}
												>
													{errors[`payment_terms.${index}.due_date`] && (
														<p className="text-xs text-red-500">
															silahkan pilih
														</p>
													)}
												</CustomDatepicker>
											</div>
										</CustomCard>
									))}

									<CustomButton
										variant="outline_ui"
										text="+ Tambah Termin"
										type="button"
										onClick={addTermPaymentDesktop}
									/>
									{errors.payment_terms && (
										<p className="text-xs text-red-500">
											silahkan isi pembayaran
										</p>
									)}
								</div>
							</div>
						)}

						<div className="px-4 text-center">
							<p className="font-inter text-sm text-meteorite">
								Pastikan data yang Anda masukan sudah sesuai sebelum menyimpan
								kontrak Kerja sama.
							</p>
							<div className="flex gap-4 pt-4 justify-center items-center">
								<CustomButton
									text="Batal"
									variant="secondary_ui"
									onClick={() => setOpenContractConfirmation(true)}
									className="w-[230px] cursor-pointer"
								/>
								<CustomButton
									text="Simpan"
									variant="primary_ui"
									type="button"
									onClick={() => setOpenConfirmation(true)}
									className="bg-dallas-green hover:bg-dallas-green w-[230px] cursor-pointer"
								/>
							</div>
						</div>
					</form>
				</div>
			</DesktopLayout>
		</div>
	);
}
