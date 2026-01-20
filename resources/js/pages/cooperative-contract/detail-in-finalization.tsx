import CustomBreadcrumbDesktop from "@/components/custom-breadcrumb-desktop";
import CustomButton from "@/components/custom-button";
import CustomCard from "@/components/custom-card";
import CustomCurrencyInput from "@/components/custom-currency-input";
import CustomDatepicker from "@/components/custom-datepicker";
import CustomFilePreview from "@/components/custom-file-preview";
import CustomHeader from "@/components/custom-header";
import CustomLabelInput from "@/components/custom-label-input";
import CustomSelectbox from "@/components/custom-selectbox";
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
	DocumentDetail,
	FinalizedContract,
	PaymentTerms,
	SharedInterface,
} from "@/types";
import { Link, useForm, usePage } from "@inertiajs/react";
import { format } from "date-fns";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export default function CooperativeContractDetailInFinalization() {
	const { cooperative_contract_final, auth } = usePage<SharedInterface>().props;
	const [openStartContract, setOpenStartContract] = useState(false);
	const [openStartContractDekstop, setOpenStartContractDesktop] =
		useState(false);

	const [openEndContract, setOpenEndContract] = useState(false);
	const [openEndContractDekstop, setOpenEndContractDesktop] = useState(false);

	const [openConfirmation, setOpenConfirmation] = useState(false);
	const [openDocuments, setOpenDocuments] = useState(false);
	const [openDocumentConfirmation, setOpenDocumentConfirmation] =
		useState(false);

	const startDateWithTimezone = new Date(
		`${cooperative_contract_final.start_contract}Z`,
	);
	const endDateWithTimezone = new Date(
		`${cooperative_contract_final.end_contract}Z`,
	);

	const user_role = auth.user?.roles[0]?.name;

	const mappedPaymentTerms = cooperative_contract_final.payment_terms.map(
		(paymentTerm) => {
			return {
				...paymentTerm,
				due_date: new Date(`${paymentTerm.due_date}Z`),
			};
		},
	);

	const { data, setData, errors, post, reset, processing } =
		useForm<FinalizedContract>({
			app_id: cooperative_contract_final.app_id,
			code: cooperative_contract_final.code,
			initiator_name: cooperative_contract_final.initiator_name,
			initiator_email: cooperative_contract_final.initiator_email,
			implementer: cooperative_contract_final.implementer,
			pic_implementer: cooperative_contract_final.pic_implementer,
			cooperation_name: cooperative_contract_final.cooperation_name,
			partner_name: cooperative_contract_final.partner_name,
			final_document_version: cooperative_contract_final.final_document_version,
			reference_number: cooperative_contract_final.reference_number,
			cooperation_period_in_numeric:
				cooperative_contract_final.cooperation_period_in_numeric,
			cooperation_period_in_text:
				cooperative_contract_final.cooperation_period_in_text,
			start_contract: startDateWithTimezone,
			end_contract: endDateWithTimezone,
			undersigned_parties_from_university:
				cooperative_contract_final.undersigned_parties_from_university,
			university_position: cooperative_contract_final.university_position,
			undersigned_parties_from_partner:
				cooperative_contract_final.undersigned_parties_from_partner,
			partner_position: cooperative_contract_final.partner_position,
			partners: cooperative_contract_final.partners,
			fund_type: cooperative_contract_final.fund_type,
			cooperation_value: cooperative_contract_final.cooperation_value,
			payment_terms: mappedPaymentTerms,
			latest_status: cooperative_contract_final.latest_status,
			documents: cooperative_contract_final.documents,
			finalization_deadline: cooperative_contract_final.finalization_deadline,
		});

	const [selectedDocument, setSelectedDocument] =
		useState<DocumentDetail | null>(data.final_document_version);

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

	function setDisabledStartDate(date: Date) {
		if (cooperative_contract_final.finalization_deadline) {
			const finalization_deadline = new Date(
				cooperative_contract_final.finalization_deadline,
			);
			finalization_deadline.setDate(finalization_deadline.getDate() + 1);
			return date <= finalization_deadline;
		}
	}

	function setDisabledEndDate(date: Date) {
		if (data.start_contract) {
			return date <= data.start_contract;
		}
	}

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

	function submit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		post("/cooperative-contract/{id}/finalize", {
			preserveScroll: false,
			onError: (e) => {
				setOpenConfirmation(false);
			},
		});
	}

	return (
		<div>
			<MobileLayout>
				<div className="relative lg:hidden">
					<div className="absolute inset-x-0 top-10 gap-4 space-y-6 overflow-auto pb-3 font-inter">
						<CustomHeader
							name="Kontrak Kerja Sama"
							href="/cooperative-contract?tab=kontrak"
						/>

						<div className="space-y-4 px-5">
							<CustomCard className="space-y-4 bg-green-pale shadow-green-card">
								<div className="flex flex-wrap justify-between">
									<div>
										<p className="text-xs text-soft-gray">No. Kontrak</p>
										<p className="text-sm">{cooperative_contract_final.code}</p>
									</div>
									<div className="my-auto">
										<Link
											href={`/cooperative-contract/${cooperative_contract_final.app_id}/preview`}
											prefetch="click"
										>
											<CustomButton
												text="Detail Kontrak"
												variant={"outline_ui"}
												useRightIcon
												className="border border-dallas-green-hover bg-green-pale font-semibold text-dallas-green-hover hover:bg-green-pale hover:text-dallas-green-hover"
											/>
										</Link>
									</div>
								</div>
								<div>
									<p className="text-xs text-soft-gray">Kontrak Kerja Sama</p>
									<p className="text-lg font-medium text-dallas-green-hover">
										{cooperative_contract_final.cooperation_name}
									</p>
								</div>
								<div className="grid grid-cols-2">
									<div>
										<p className="text-xs text-soft-gray">Inisiator</p>
										<p className="text-sm">
											{cooperative_contract_final.initiator_name}
										</p>
									</div>
									<div className="flex flex-col">
										<p className="text-xs text-soft-gray">Email</p>
										<p className="text-sm break-all overflow-hidden line-clamp-2">
											{cooperative_contract_final.initiator_email}
										</p>
									</div>
								</div>
								<div>
									<p className="text-xs text-soft-gray">Mitra</p>
									<p className="text-sm break-all overflow-hidden line-clamp-2">
										{cooperative_contract_final.initiator_email}
									</p>
								</div>
							</CustomCard>

							<CustomCard className="space-y-4">
								<div className="flex justify-between">
									<div className="my-auto">
										<p className="font-medium text-meteorite">
											Dokumen ({data.final_document_version.version_name})
										</p>
									</div>
									<div className="space-y-1 text-sm">
										<p className="text-soft-gray">Dibuat</p>
										<p className="font-medium text-meteorite">
											{data.final_document_version.created_at}
										</p>
									</div>
								</div>
								<CustomFilePreview>
									<div className="w-[70%] text-sm">
										<p className="text-soft-gray">Dokumen Kontrak Kerja Sama</p>
										<p className="font-medium text-meteorite">
											{data?.final_document_version?.name}
										</p>
									</div>
									<button
										type="button"
										disabled={user_role !== "approver"}
										className="flex gap-2"
										onClick={() => {
											setOpenDocuments(true);
										}}
									>
										<p className="my-auto text-sm font-medium text-blue-process">
											Ubah
										</p>
										<img
											src="/chevron-right-blue.svg"
											alt="Chevron Right"
											className="my-auto h-2.5 w-2.5"
										/>
									</button>
								</CustomFilePreview>
								<div className="text-sm">
									<p className="text-soft-gray">Catatan</p>
									<p className="font-medium text-meteorite">
										{data.final_document_version.notes ?? "-"}
									</p>
								</div>
							</CustomCard>

							<form onSubmit={submit} className="space-y-10" id="contract-form">
								<div className="space-y-8">
									{/* CONTRACT PERIOD INFORMATION ========================================================================== */}
									<div className="space-y-6">
										<FormSection name="Kontrak" className="px-0" />
										<div className="space-y-6 px-4">
											<CustomLabelInput
												labelID="contract-name"
												inputID="contract-name"
												labelName="Judul Kontrak Kerja sama"
												defaultValue={data.cooperation_name}
												disabled={user_role !== "approver"}
												onChangeInput={(e) =>
													setData("cooperation_name", e.target.value)
												}
											>
												{errors.cooperation_name && (
													<p className="text-xs text-red-500">silahkan isi</p>
												)}
											</CustomLabelInput>
											<CustomLabelInput
												labelID="reference-number"
												inputID="reference-number"
												labelName="Nomor MOU/PKS"
												disabled={user_role !== "approver"}
												onChangeInput={(e) =>
													setData("reference_number", e.target.value)
												}
											>
												{errors.reference_number && (
													<p className="text-xs text-red-500">silahkan isi</p>
												)}
											</CustomLabelInput>
										</div>
									</div>
									<div className="space-y-6">
										<FormSection name="Periode Kerja Sama" className="px-0" />
										<div className="flex gap-4 px-4">
											<CustomLabelInput
												labelID="cooperation-period-numeric"
												labelName="Periode"
												inputID="cooperation-period-numeric"
												onChangeInput={(e) =>
													setData(
														"cooperation_period_in_numeric",
														e.target.value,
													)
												}
												defaultValue={data.cooperation_period_in_numeric}
												className="w-full"
												disabled={user_role !== "approver"}
											>
												{errors.cooperation_period_in_numeric && (
													<p className="text-xs text-red-500">silahkan isi</p>
												)}
											</CustomLabelInput>

											<CustomSelectbox
												labelID="cooperation-period-text"
												labelName="Periode"
												selectID="cooperation-period-text"
												disabled={user_role !== "approver"}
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
												defaultValue={data.cooperation_period_in_text}
											/>
										</div>
										<div className="px-4">
											<CustomDatepicker
												labelID="start-contract"
												labelName="Mulai Kontrak"
												open={openStartContract}
												setOpen={setOpenStartContract}
												dateID="start-contract"
												useDefaultIcon={false}
												disabled={(date) =>
													setDisabledStartDate(date) as boolean
												}
												disabledPopover={user_role !== "approver"}
												dateName={
													data.start_contract
														? typeof data.start_contract === "string"
															? data.start_contract
															: (
																	data.start_contract as Date
																).toLocaleDateString()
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
													setOpenStartContract(false);
												}}
											/>
										</div>
										<div className="px-4">
											<CustomDatepicker
												labelID="end-contract"
												labelName="Selesai Kontrak"
												open={openEndContract}
												setOpen={setOpenEndContract}
												dateID="end-contract"
												useDefaultIcon={false}
												disabled={(date) => setDisabledEndDate(date) as boolean}
												disabledPopover={user_role !== "approver"}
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
											/>
										</div>
									</div>

									{/* PIC INFORMATION ========================================================================== */}
									<div className="space-y-6">
										<FormSection name="Penanggung Jawab" className="px-0" />
										<div className="space-y-6 px-4">
											<p className="font-quicksand font-bold text-blue-process">
												Civitas UI
											</p>
											<div className="flex w-full gap-4">
												<CustomLabelInput
													labelID="civitas-name"
													labelName="Yang bertanda tangan"
													inputID="civitas-name"
													disabled={user_role !== "approver"}
													onChangeInput={(e) =>
														setData(
															"undersigned_parties_from_university",
															e.target.value,
														)
													}
													defaultValue={
														data.undersigned_parties_from_university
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
													disabled={user_role !== "approver"}
													onChangeInput={(e) =>
														setData("university_position", e.target.value)
													}
													defaultValue={data.university_position}
													className="w-full"
												>
													{errors.university_position && (
														<p className="text-xs text-red-500">silahkan isi</p>
													)}
												</CustomLabelInput>
											</div>
										</div>
										<div className="space-y-6 px-4">
											<p className="font-quicksand font-bold text-blue-process">
												Mitra
											</p>
											<div className="flex w-full gap-4">
												<CustomLabelInput
													labelID="partner-name"
													labelName="Yang bertanda tangan"
													inputID="partner-name"
													disabled={user_role !== "approver"}
													onChangeInput={(e) =>
														setData(
															"undersigned_parties_from_partner",
															e.target.value,
														)
													}
													defaultValue={data.undersigned_parties_from_partner}
												>
													{errors.undersigned_parties_from_partner && (
														<p className="text-xs text-red-500">silahkan isi</p>
													)}
												</CustomLabelInput>
												<CustomLabelInput
													labelID="partner-occupation"
													labelName="Jabatan"
													inputID="partner-occupation"
													disabled={user_role !== "approver"}
													onChangeInput={(e) =>
														setData("partner_position", e.target.value)
													}
													defaultValue={data.partner_position}
													className="w-full"
												>
													{errors.partner_position && (
														<p className="text-xs text-red-500">silahkan isi</p>
													)}
												</CustomLabelInput>
											</div>
										</div>
										<div className="space-y-6 px-4">
											<p className="font-quicksand font-bold text-blue-process">
												Pelaksana
											</p>
											<CustomLabelInput
												labelID="partner-name"
												labelName="Pihak Pelaksana"
												inputID="partner-name"
												onChangeInput={(e) =>
													setData(
														"undersigned_parties_from_partner",
														e.target.value,
													)
												}
												defaultValue={data.implementer}
												disabled
											>
												{errors.implementer && (
													<p className="text-xs text-red-500">silahkan isi</p>
												)}
											</CustomLabelInput>
											<CustomLabelInput
												labelID="partner-occupation"
												labelName="PIC Pelaksana"
												inputID="partner-occupation"
												disabled={user_role !== "approver"}
												onChangeInput={(e) =>
													setData("partner_position", e.target.value)
												}
												className="w-full"
												defaultValue={data.pic_implementer}
											>
												{errors.pic_implementer && (
													<p className="text-xs text-red-500">silahkan isi</p>
												)}
											</CustomLabelInput>
										</div>
									</div>

									{/* FUND INFORMATION ========================================================================== */}
									<div className="space-y-4">
										<FormSection name="Pendanaan" className="px-0" />
										<div className="space-y-6 px-4">
											<div className="flex w-full gap-8">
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
													disabled={user_role !== "approver"}
													defaultValue={data.fund_type}
													onValueChange={(e) => {
														setData("fund_type", e);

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
											{data.fund_type === "Nominal" && (
												<CustomCurrencyInput
													labelID="cooperation-value"
													labelName="Nilai Kerja Sama"
													inputID="cooperation-value"
													disabled={user_role !== "approver"}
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

									{/* PAYMENT TERM INFORMATION ========================================================================== */}
									{data.fund_type === "Nominal" && (
										<div className="space-y-4">
											<FormSection name="Term Pembayaran" className="px-0" />
											<div className="space-y-4">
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
																disabled={user_role !== "approver"}
																className="font-quicksand text-xs font-bold text-warm-red"
																onClick={() =>
																	removeDocument(paymentTerm.app_id)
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
																disabled={user_role !== "approver"}
																onValueChange={(e) => {
																	handlePaymentTermChange(
																		paymentTerm.app_id,
																		"amount",
																		e as string,
																	);
																}} // val is unformatted string number
																className="w-full pt-2.5"
																defaultValue={paymentTerm.amount}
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
																disabledPopover={user_role !== "approver"}
																setOpen={(isOpen) =>
																	setOpenById(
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

												<div className="px-5">
													<CustomButton
														variant="outline_ui"
														text="+ Tambah Termin"
														type="button"
														onClick={addTermPayment}
														disabled={user_role !== "approver"}
													/>
													{errors.payment_terms && (
														<p className="text-xs text-red-500">
															silahkan isi pembayaran
														</p>
													)}
												</div>
											</div>
										</div>
									)}
								</div>
								<div className="px-4 text-center">
									<p className="font-inter text-sm text-meteorite">
										Pastikan data yang Anda masukan sudah sesuai sebelum
										menyimpan kontrak Kerja sama.
									</p>
									<div className="pt-4">
										<CustomButton
											text="Finalisasi"
											variant="primary_ui"
											type="button"
											onClick={() => setOpenConfirmation(true)}
											disabled={user_role !== "approver"}
											className="bg-dallas-green hover:bg-dallas-green"
										/>
									</div>
								</div>
							</form>
							{/* ============================= CONTRACT ACTIVATION DIALOG ============================= */}
							<Dialog
								open={openConfirmation}
								onOpenChange={setOpenConfirmation}
							>
								<DialogContent className="w-[400px] rounded-2xl border-none px-4 sm:max-w-[400px] [&>button]:hidden">
									<DialogHeader hidden>
										<DialogTitle hidden />
										<DialogDescription hidden />
									</DialogHeader>
									<div className="space-y-8">
										<div className="flex flex-col items-center justify-center space-y-4">
											<img src="/circle-check.svg" alt="Circle Check Icon" />
											<p className="text-center font-medium text-meteorite">
												Aktifkan Kontrak Kerja Sama ini ?
											</p>
											<p className="text-center text-sm text-meteorite">
												Pastikan seluruh data sudah sesuai dan dokumen kontrak
												final telah selesai ditandatangani oleh kedua pihak
											</p>
										</div>
										<div className="flex gap-2">
											<CustomButton
												text="Tidak"
												variant="primary_ui"
												type="button"
												onClick={() => setOpenConfirmation(false)}
												className="bg-mist-grey text-soft-gray hover:bg-mist-grey"
											/>
											<CustomButton
												text="Ya, Simpan"
												variant="primary_ui"
												type="submit"
												onClick={() => submit}
												disabled={processing}
												form="contract-form"
												className="bg-dallas-green-hover hover:bg-dallas-green-hover"
											/>
										</div>
									</div>
								</DialogContent>
							</Dialog>

							{/* ============================= LIST OF DOCUMENT DIALOG ============================= */}
							<Dialog open={openDocuments} onOpenChange={setOpenDocuments}>
								<DialogContent className="max-h-[550px] w-[430px] overflow-y-auto rounded-2xl border-none sm:max-w-[430px] [&>button]:hidden">
									<DialogHeader>
										<DialogTitle className="font-inter font-medium">
											Versi Dokumen
										</DialogTitle>
										<DialogDescription hidden />
									</DialogHeader>

									{cooperative_contract_final.documents && (
										<div className="space-y-4">
											{cooperative_contract_final.documents.map((document) => (
												<label
													key={document.app_id}
													className="flex items-center gap-3 cursor-pointer group"
												>
													<input
														type="radio"
														name="custom-radio"
														value={document.app_id}
														checked={
															selectedDocument?.app_id === document.app_id
														}
														onChange={(e) =>
															setSelectedDocument({
																...document,
																app_id: e.target.value,
															})
														}
														className="sr-only"
													/>

													<CustomCard className="flex w-full flex-col gap-4">
														<div className="space-y-3 flex justify-between">
															<div className="space-y-2">
																<div>
																	<p>{document.version_name}</p>
																</div>
																<div className="text-sm text-soft-gray">
																	<p>{document.created_by}</p>
																	<p>{document.email}</p>
																</div>
															</div>
															<div
																className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
																	selectedDocument?.app_id === document.app_id
																		? "bg-blue-ui"
																		: "bg-blue-pale border-blue-ui border"
																}`}
															>
																{selectedDocument?.app_id ===
																	document.app_id && (
																	<img
																		src="/check-white.svg"
																		alt="Check Icon"
																		className="my-auto h-4 w-4 "
																	/>
																)}
															</div>
														</div>
														<div className="space-y-3">
															<CustomFilePreview>
																<div>
																	<p className="text-sm text-meteorite font-medium">
																		{document.name}
																	</p>
																</div>
															</CustomFilePreview>
															{document.notes && (
																<div className="bg-yellow-pale rounded-[12px] p-2.5">
																	<p className="text-sm text-soft-gray">
																		Catatan:
																	</p>
																	<p className="text-sm text-meteorite">
																		{document.notes}
																	</p>
																</div>
															)}
														</div>
													</CustomCard>
												</label>
											))}
										</div>
									)}
									<div className=" flex gap-4">
										<CustomButton
											text="Batal"
											onClick={() => {
												setSelectedDocument(data.final_document_version);
												setOpenDocuments(false);
											}}
											className="bg-grey-lite text-soft-gray font-semibold hover:bg-grey-lite"
											variant={"primary_ui"}
										/>
										<CustomButton
											text="Ubah"
											variant={"primary_ui"}
											onClick={() => {
												setOpenDocuments(false);
												setOpenDocumentConfirmation(true);
											}}
										/>
									</div>
								</DialogContent>
							</Dialog>

							{/* ============================= DOCUMENT CONFIRMATION DIALOG ============================= */}
							<Dialog
								open={openDocumentConfirmation}
								onOpenChange={setOpenDocumentConfirmation}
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
												Apakah Anda yakin ingin merubah dokumen kontrak berikut
												ini ?
											</p>

											<CustomFilePreview classNames="w-full">
												<div className="flex justify-between w-full">
													<div className="my-auto">
														<p className="text-sm text-meteorite font-medium">
															{data.final_document_version.name}
														</p>
													</div>
													<div className="pr-2">
														<p className="font-medium">
															{data.final_document_version.version_name}
														</p>
													</div>
												</div>
											</CustomFilePreview>
											<img src="/arrow-bottom.svg" alt="Arrow Button Icon" />
											<CustomFilePreview classNames="w-full">
												<div className="flex justify-between w-full">
													<div className="my-auto">
														<p className="text-sm text-meteorite font-medium">
															{selectedDocument?.name}
														</p>
													</div>
													<div className="pr-2">
														<p className="font-medium">
															{selectedDocument?.version_name}
														</p>
													</div>
												</div>
											</CustomFilePreview>
										</div>
										<div className="flex gap-4">
											<CustomButton
												text="Ya, Ubah Dokumen"
												onClick={() => {
													setOpenDocumentConfirmation(false);
													setOpenDocuments(false);
													setData(
														"final_document_version",
														selectedDocument as DocumentDetail,
													);
												}}
												className="bg-mist-grey text-soft-gray font-semibold hover:bg-mist-grey"
												variant={"primary_ui"}
											/>
											<CustomButton
												text="Tidak"
												className="bg-yellow-golden hover:bg-yellow-golden"
												variant={"primary_ui"}
												onClick={() => {
													setSelectedDocument(data.final_document_version);
													setOpenDocumentConfirmation(false);
													setOpenDocuments(true);
												}}
											/>
										</div>
									</div>
								</DialogContent>
							</Dialog>
						</div>
					</div>
				</div>
			</MobileLayout>

			<DesktopLayout>
				<div className="flex flex-col gap-8 px-[180px] pt-10 pb-32">
					<div className="w-[750px]">
						<CustomBreadcrumbDesktop
							text="Kerja Sama"
							className="text-blue-process"
							href="/cooperative-contract?tab=kontrak"
						/>
						<p className="font-quicksand text-2xl font-bold text-blue-ui-dark text-justify hyphens-auto break-words">
							Detil Kontrak
						</p>
					</div>
					<div className="space-y-4 px-5">
						<CustomCard className="space-y-4 bg-green-pale shadow-green-card">
							<div className="flex flex-wrap justify-between">
								<div>
									<p className="text-xs text-soft-gray">No. Kontrak</p>
									<p className="text-sm">{cooperative_contract_final.code}</p>
								</div>
								<div className="my-auto">
									<Link
										href={`/cooperative-contract/${cooperative_contract_final.app_id}/preview`}
										prefetch="click"
									>
										<CustomButton
											text="Detail Kontrak"
											variant={"outline_ui"}
											useRightIcon
											className="border border-dallas-green-hover bg-green-pale font-semibold text-dallas-green-hover hover:bg-green-pale hover:text-dallas-green-hover"
										/>
									</Link>
								</div>
							</div>
							<div>
								<p className="text-xs text-soft-gray">Kontrak Kerja Sama</p>
								<p className="text-lg font-medium text-dallas-green-hover">
									{cooperative_contract_final.cooperation_name}
								</p>
							</div>
							<div className="grid grid-cols-2">
								<div>
									<p className="text-xs text-soft-gray">Inisiator</p>
									<p className="text-sm">
										{cooperative_contract_final.initiator_name}
									</p>
								</div>
								<div className="flex flex-col">
									<p className="text-xs text-soft-gray">Email</p>
									<p className="text-sm break-all overflow-hidden line-clamp-2">
										{cooperative_contract_final.initiator_email}
									</p>
								</div>
							</div>
							<div>
								<p className="text-xs text-soft-gray">Mitra</p>
								<p className="text-sm break-all overflow-hidden line-clamp-2">
									{cooperative_contract_final.initiator_email}
								</p>
							</div>
						</CustomCard>

						<CustomCard className="space-y-4">
							<div className="flex justify-between">
								<div className="my-auto">
									<p className="font-medium text-meteorite">
										Dokumen ({data.final_document_version.version_name})
									</p>
								</div>
								<div className="space-y-1 text-sm">
									<p className="text-soft-gray">Dibuat</p>
									<p className="font-medium text-meteorite">
										{data.final_document_version.created_at}
									</p>
								</div>
							</div>
							<CustomFilePreview>
								<div className="w-full text-sm">
									<p className="text-soft-gray">Dokumen Kontrak Kerja Sama</p>
									<p className="font-medium text-meteorite">
										{data?.final_document_version?.name}
									</p>
								</div>
								<button
									type="button"
									disabled={user_role !== "approver"}
									className="flex gap-2 pr-4 cursor-pointer"
									onClick={() => {
										setOpenDocuments(true);
									}}
								>
									<p className="my-auto text-sm font-medium text-blue-process">
										Ubah
									</p>
									<img
										src="/chevron-right-blue.svg"
										alt="Chevron Right"
										className="my-auto h-2.5 w-2.5"
									/>
								</button>
							</CustomFilePreview>
							<div className="text-sm">
								<p className="text-soft-gray">Catatan</p>
								<p className="font-medium text-meteorite">
									{data.final_document_version.notes ?? "-"}
								</p>
							</div>
						</CustomCard>

						<form onSubmit={submit} className="space-y-10" id="contract-form">
							<div className="space-y-8">
								{/* CONTRACT PERIOD INFORMATION ========================================================================== */}
								<div className="space-y-6 px-5 pt-[15px] pb-8 shadow-card rounded-[15px] bg-white">
									<FormSection name="Kontrak" className="px-0" />
									<div className="space-y-6 px-4">
										<CustomLabelInput
											labelID="contract-name"
											inputID="contract-name"
											labelName="Judul Kontrak Kerja sama"
											defaultValue={data.cooperation_name}
											disabled={user_role !== "approver"}
											onChangeInput={(e) =>
												setData("cooperation_name", e.target.value)
											}
										>
											{errors.cooperation_name && (
												<p className="text-xs text-red-500">silahkan isi</p>
											)}
										</CustomLabelInput>
										<CustomLabelInput
											labelID="reference-number"
											inputID="reference-number"
											labelName="Nomor MOU/PKS"
											disabled={user_role !== "approver"}
											onChangeInput={(e) =>
												setData("reference_number", e.target.value)
											}
										>
											{errors.reference_number && (
												<p className="text-xs text-red-500">silahkan isi</p>
											)}
										</CustomLabelInput>
									</div>
								</div>
								<div className="space-y-6 px-5 pt-[15px] pb-8 shadow-card rounded-[15px] bg-white">
									<FormSection name="Periode Kerja Sama" className="px-0" />
									<div className="flex gap-4 px-4">
										<CustomLabelInput
											labelID="cooperation-period-numeric"
											labelName="Periode"
											inputID="cooperation-period-numeric"
											onChangeInput={(e) =>
												setData("cooperation_period_in_numeric", e.target.value)
											}
											defaultValue={data.cooperation_period_in_numeric}
											className="w-full"
											disabled={user_role !== "approver"}
										>
											{errors.cooperation_period_in_numeric && (
												<p className="text-xs text-red-500">silahkan isi</p>
											)}
										</CustomLabelInput>

										<CustomSelectbox
											labelID="cooperation-period-text"
											labelName="Periode"
											selectID="cooperation-period-text"
											disabled={user_role !== "approver"}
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
											defaultValue={data.cooperation_period_in_text}
										/>
									</div>
									<div className="px-4">
										<CustomDatepicker
											labelID="start-contract"
											labelName="Mulai Kontrak"
											open={openStartContractDekstop}
											setOpen={setOpenStartContractDesktop}
											dateID="start-contract"
											useDefaultIcon={false}
											disabled={(date) => setDisabledStartDate(date) as boolean}
											disabledPopover={user_role !== "approver"}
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
												setOpenStartContractDesktop(false);
											}}
										/>
									</div>
									<div className="px-4">
										<CustomDatepicker
											labelID="end-contract"
											labelName="Selesai Kontrak"
											open={openEndContractDekstop}
											setOpen={setOpenEndContractDesktop}
											dateID="end-contract"
											useDefaultIcon={false}
											disabled={(date) => setDisabledEndDate(date) as boolean}
											disabledPopover={user_role !== "approver"}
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
										/>
									</div>
								</div>

								{/* PIC INFORMATION ========================================================================== */}
								<div className="space-y-6 px-5 pt-[15px] pb-8 shadow-card rounded-[15px] bg-white">
									<FormSection name="Penanggung Jawab" className="px-0" />
									<div className="space-y-6 px-4">
										<p className="font-quicksand font-bold text-blue-process">
											Civitas UI
										</p>
										<div className="flex w-full gap-4">
											<CustomLabelInput
												labelID="civitas-name"
												labelName="Yang bertanda tangan"
												inputID="civitas-name"
												disabled={user_role !== "approver"}
												onChangeInput={(e) =>
													setData(
														"undersigned_parties_from_university",
														e.target.value,
													)
												}
												defaultValue={data.undersigned_parties_from_university}
											>
												{errors.undersigned_parties_from_university && (
													<p className="text-xs text-red-500">silahkan isi</p>
												)}
											</CustomLabelInput>
											<CustomLabelInput
												labelID="civitas-occupation-name"
												labelName="Jabatan"
												inputID="civitas-occupation-name"
												disabled={user_role !== "approver"}
												onChangeInput={(e) =>
													setData("university_position", e.target.value)
												}
												defaultValue={data.university_position}
												className="w-full"
											>
												{errors.university_position && (
													<p className="text-xs text-red-500">silahkan isi</p>
												)}
											</CustomLabelInput>
										</div>
									</div>
									<div className="space-y-6 px-4">
										<p className="font-quicksand font-bold text-blue-process">
											Mitra
										</p>
										<div className="flex w-full gap-4">
											<CustomLabelInput
												labelID="partner-name"
												labelName="Yang bertanda tangan"
												inputID="partner-name"
												disabled={user_role !== "approver"}
												onChangeInput={(e) =>
													setData(
														"undersigned_parties_from_partner",
														e.target.value,
													)
												}
												defaultValue={data.undersigned_parties_from_partner}
											>
												{errors.undersigned_parties_from_partner && (
													<p className="text-xs text-red-500">silahkan isi</p>
												)}
											</CustomLabelInput>
											<CustomLabelInput
												labelID="partner-occupation"
												labelName="Jabatan"
												inputID="partner-occupation"
												disabled={user_role !== "approver"}
												onChangeInput={(e) =>
													setData("partner_position", e.target.value)
												}
												defaultValue={data.partner_position}
												className="w-full"
											>
												{errors.partner_position && (
													<p className="text-xs text-red-500">silahkan isi</p>
												)}
											</CustomLabelInput>
										</div>
									</div>
									<div className="space-y-6 px-4">
										<p className="font-quicksand font-bold text-blue-process">
											Pelaksana
										</p>
										<CustomLabelInput
											labelID="partner-name"
											labelName="Pihak Pelaksana"
											inputID="partner-name"
											onChangeInput={(e) =>
												setData(
													"undersigned_parties_from_partner",
													e.target.value,
												)
											}
											defaultValue={data.implementer}
											disabled
										>
											{errors.implementer && (
												<p className="text-xs text-red-500">silahkan isi</p>
											)}
										</CustomLabelInput>
										<CustomLabelInput
											labelID="partner-occupation"
											labelName="PIC Pelaksana"
											inputID="partner-occupation"
											disabled={user_role !== "approver"}
											onChangeInput={(e) =>
												setData("partner_position", e.target.value)
											}
											className="w-full"
											defaultValue={data.pic_implementer}
										>
											{errors.pic_implementer && (
												<p className="text-xs text-red-500">silahkan isi</p>
											)}
										</CustomLabelInput>
									</div>
								</div>

								{/* FUND INFORMATION ========================================================================== */}
								<div className="space-y-6 px-5 pt-[15px] pb-8 shadow-card rounded-[15px] bg-white">
									<FormSection name="Pendanaan" className="px-0" />
									<div className="space-y-6 px-4">
										<div className="flex w-full gap-8">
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
												disabled={user_role !== "approver"}
												defaultValue={data.fund_type}
												onValueChange={(e) => {
													setData("fund_type", e);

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
										{data.fund_type === "Nominal" && (
											<CustomCurrencyInput
												labelID="cooperation-value"
												labelName="Nilai Kerja Sama"
												inputID="cooperation-value"
												disabled={user_role !== "approver"}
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

								{/* PAYMENT TERM INFORMATION ========================================================================== */}
								{data.fund_type === "Nominal" && (
									<div className="space-y-6 px-5 pt-[15px] pb-8 shadow-card rounded-[15px] bg-white">
										<FormSection name="Term Pembayaran" className="px-0" />
										<div className="space-y-4">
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
															disabled={user_role !== "approver"}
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
															disabled={user_role !== "approver"}
															onValueChange={(e) => {
																handlePaymentTermChange(
																	paymentTerm.app_id,
																	"amount",
																	e as string,
																);
															}} // val is unformatted string number
															className="w-full pt-2.5"
															defaultValue={paymentTerm.amount}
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
															open={!!openStatesDesktop[paymentTerm.app_id]}
															disabledPopover={user_role !== "approver"}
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

											<div className="px-5">
												<CustomButton
													variant="outline_ui"
													text="+ Tambah Termin"
													type="button"
													onClick={addTermPaymentDesktop}
													disabled={user_role !== "approver"}
												/>
												{errors.payment_terms && (
													<p className="text-xs text-red-500">
														silahkan isi pembayaran
													</p>
												)}
											</div>
										</div>
									</div>
								)}
							</div>
							<div className="px-4 text-center">
								<p className="font-inter text-sm text-meteorite">
									Pastikan data yang Anda masukan sudah sesuai sebelum menyimpan
									kontrak Kerja sama.
								</p>
								<div className="pt-4">
									<CustomButton
										text="Finalisasi"
										variant="primary_ui"
										type="button"
										onClick={() => setOpenConfirmation(true)}
										disabled={user_role !== "approver"}
										className="bg-dallas-green hover:bg-dallas-green w-[230px] cursor-pointer"
									/>
								</div>
							</div>
						</form>
						{/* ============================= CONTRACT ACTIVATION DIALOG ============================= */}
						<Dialog open={openConfirmation} onOpenChange={setOpenConfirmation}>
							<DialogContent className="w-[400px] rounded-2xl border-none px-4 sm:max-w-[400px] [&>button]:hidden">
								<DialogHeader hidden>
									<DialogTitle hidden />
									<DialogDescription hidden />
								</DialogHeader>
								<div className="space-y-8">
									<div className="flex flex-col items-center justify-center space-y-4">
										<img src="/circle-check.svg" alt="Circle Check Icon" />
										<p className="text-center font-medium text-meteorite">
											Aktifkan Kontrak Kerja Sama ini ?
										</p>
										<p className="text-center text-sm text-meteorite">
											Pastikan seluruh data sudah sesuai dan dokumen kontrak
											final telah selesai ditandatangani oleh kedua pihak
										</p>
									</div>
									<div className="flex gap-2">
										<CustomButton
											text="Tidak"
											variant="primary_ui"
											type="button"
											onClick={() => setOpenConfirmation(false)}
											className="bg-mist-grey text-soft-gray hover:bg-mist-grey"
										/>
										<CustomButton
											text="Ya, Simpan"
											variant="primary_ui"
											type="submit"
											onClick={() => submit}
											disabled={processing}
											form="contract-form"
											className="bg-dallas-green-hover hover:bg-dallas-green-hover"
										/>
									</div>
								</div>
							</DialogContent>
						</Dialog>

						{/* ============================= LIST OF DOCUMENT DIALOG ============================= */}
						<Dialog open={openDocuments} onOpenChange={setOpenDocuments}>
							<DialogContent className="max-h-[550px] w-[430px] overflow-y-auto rounded-2xl border-none sm:max-w-[430px] [&>button]:hidden">
								<DialogHeader>
									<DialogTitle className="font-inter font-medium">
										Versi Dokumen
									</DialogTitle>
									<DialogDescription hidden />
								</DialogHeader>

								{cooperative_contract_final.documents && (
									<div className="space-y-4">
										{cooperative_contract_final.documents.map((document) => (
											<label
												key={document.app_id}
												className="flex items-center gap-3 cursor-pointer group"
											>
												<input
													type="radio"
													name="custom-radio"
													value={document.app_id}
													checked={selectedDocument?.app_id === document.app_id}
													onChange={(e) =>
														setSelectedDocument({
															...document,
															app_id: e.target.value,
														})
													}
													className="sr-only"
												/>

												<CustomCard className="flex w-full flex-col gap-4">
													<div className="space-y-3 flex justify-between">
														<div className="space-y-2">
															<div>
																<p>{document.version_name}</p>
															</div>
															<div className="text-sm text-soft-gray">
																<p>{document.created_by}</p>
																<p>{document.email}</p>
															</div>
														</div>
														<div
															className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
																selectedDocument?.app_id === document.app_id
																	? "bg-blue-ui"
																	: "bg-blue-pale border-blue-ui border"
															}`}
														>
															{selectedDocument?.app_id === document.app_id && (
																<img
																	src="/check-white.svg"
																	alt="Check Icon"
																	className="my-auto h-4 w-4 "
																/>
															)}
														</div>
													</div>
													<div className="space-y-3">
														<CustomFilePreview>
															<div>
																<p className="text-sm text-meteorite font-medium">
																	{document.name}
																</p>
															</div>
														</CustomFilePreview>
														{document.notes && (
															<div className="bg-yellow-pale rounded-[12px] p-2.5">
																<p className="text-sm text-soft-gray">
																	Catatan:
																</p>
																<p className="text-sm text-meteorite">
																	{document.notes}
																</p>
															</div>
														)}
													</div>
												</CustomCard>
											</label>
										))}
									</div>
								)}
								<div className="flex gap-4">
									<CustomButton
										text="Batal"
										onClick={() => {
											setSelectedDocument(data.final_document_version);
											setOpenDocuments(false);
										}}
										className="bg-grey-lite text-soft-gray font-semibold hover:bg-grey-lite"
										variant={"primary_ui"}
									/>
									<CustomButton
										text="Ubah"
										variant={"primary_ui"}
										onClick={() => {
											setOpenDocuments(false);
											setOpenDocumentConfirmation(true);
										}}
									/>
								</div>
							</DialogContent>
						</Dialog>

						{/* ============================= DOCUMENT CONFIRMATION DIALOG ============================= */}
						<Dialog
							open={openDocumentConfirmation}
							onOpenChange={setOpenDocumentConfirmation}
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
											Apakah Anda yakin ingin merubah dokumen kontrak berikut
											ini ?
										</p>

										<CustomFilePreview classNames="w-full">
											<div className="flex justify-between w-full">
												<div className="my-auto">
													<p className="text-sm text-meteorite font-medium">
														{data.final_document_version.name}
													</p>
												</div>
												<div className="pr-2">
													<p className="font-medium">
														{data.final_document_version.version_name}
													</p>
												</div>
											</div>
										</CustomFilePreview>
										<img src="/arrow-bottom.svg" alt="Arrow Button Icon" />
										<CustomFilePreview classNames="w-full">
											<div className="flex justify-between w-full">
												<div className="my-auto">
													<p className="text-sm text-meteorite font-medium">
														{selectedDocument?.name}
													</p>
												</div>
												<div className="pr-2">
													<p className="font-medium">
														{selectedDocument?.version_name}
													</p>
												</div>
											</div>
										</CustomFilePreview>
									</div>
									<div className="flex gap-4">
										<CustomButton
											text="Ya, Ubah Dokumen"
											onClick={() => {
												setOpenDocumentConfirmation(false);
												setOpenDocuments(false);
												setData(
													"final_document_version",
													selectedDocument as DocumentDetail,
												);
											}}
											className="bg-mist-grey text-soft-gray font-semibold hover:bg-mist-grey"
											variant={"primary_ui"}
										/>
										<CustomButton
											text="Tidak"
											className="bg-yellow-golden hover:bg-yellow-golden"
											variant={"primary_ui"}
											onClick={() => {
												setSelectedDocument(data.final_document_version);
												setOpenDocumentConfirmation(false);
												setOpenDocuments(true);
											}}
										/>
									</div>
								</div>
							</DialogContent>
						</Dialog>
					</div>
				</div>
			</DesktopLayout>
		</div>
	);
}
