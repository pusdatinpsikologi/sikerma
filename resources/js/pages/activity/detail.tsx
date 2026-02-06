import CustomBreadcrumbDesktop from "@/components/custom-breadcrumb-desktop";
import CustomButton from "@/components/custom-button";
import CustomCard from "@/components/custom-card";
import CustomCurrencyInput from "@/components/custom-currency-input";
import CustomFilePreview from "@/components/custom-file-preview";
import CustomHeader from "@/components/custom-header";
import CustomLabelInput from "@/components/custom-label-input";
import CustomTabGroup from "@/components/custom-tab-group";
import CustomTag from "@/components/custom-tag";
import CustomTextarea from "@/components/custom-textarea";
import CustomUploader from "@/components/custom-uploader";
import FormSection from "@/components/form-section";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import DesktopLayout from "@/layouts/desktop-layout";
import MobileLayout from "@/layouts/mobile-layout";
import { formatCurrency, formatDate } from "@/lib/utils";
import type {
	ActivityForm,
	DocumentInterface,
	PaymentForm,
	PaymentTerm,
	SharedInterface,
	WorkItem,
} from "@/types";
import { Link, router, useForm, usePage } from "@inertiajs/react";
import { useState } from "react";
import { toast } from "sonner";
import { v4 as uuidv4 } from "uuid";

export default function ActivityDetail() {
	const { activity, auth } = usePage<SharedInterface>().props;
	const page = usePage();
	const params = new URLSearchParams(page.url.split("?")[1]);

	const [tab, setTab] = useState(params.get("tab") ?? "detil");
	const [openConfirmation, setOpenConfirmation] = useState(false);
	const [openFinishConfirmation, setOpenFinishConfirmation] = useState(false);
	const [paymentDetail, setPaymentDetail] = useState<PaymentTerm>();
	const [workInput, setWorkInput] = useState(false);
	const [workItemName, setWorkItemName] = useState<string>();
	const [workItemID, setWorkItemID] = useState<string>();
	const [workItemAttachment, setWorkItemAttachment] = useState<
		File | undefined
	>();
	const [openWorkAttachment, setOpenWorkAttachment] = useState(false);
	const [openPaymentConfirmation, setOpenPaymentConfirmation] = useState(false);
	const [openActivityReportConfirmation, setOpenActivityReportConfirmation] =
		useState(false);
	const [openWorkItemRemoveConfirmation, setOpenWorkItemRemoveConfirmation] =
		useState(false);

	const { data, setData, post, transform, processing } = useForm<ActivityForm>({
		app_id: activity.app_id,
		implementation_results: activity.implementation_results ?? "",
		documents: [],
		work_lists: activity.work_lists ?? [],
	});
	const userRole = auth.user?.roles[0].name;

	const {
		data: paymentData,
		setData: setPaymentData,
		errors: paymentErrors,
		post: postPayment,
		reset: resetPaymentData,
	} = useForm<PaymentForm>({
		app_id: "",
		nominal: "",
		proof_of_payment: undefined,
	});

	const {
		setData: setWorkItemData,
		post: postWorkItem,
		transform: transformWorkItem,
	} = useForm<WorkItem>();

	const firstPIC = activity.list_of_pic[0];

	const getTagColor = (status: string) => {
		if (status === "Selesai") {
			return "bg-lime-green text-white";
		}
		if (status === "Berlangsung") {
			return "bg-tight-blue text-white";
		}
		return "bg-gray-smoke text-soft-gray";
	};

	function handleDocumentChange<K extends keyof Omit<DocumentInterface, "id">>(
		id: string,
		field: K,
		value: DocumentInterface[K],
	) {
		const updated = data.documents.map((doc) =>
			doc.app_id === id ? { ...doc, [field]: value } : doc,
		);
		setData("documents", updated);
	}

	const addDocument = () => {
		const newDocument: DocumentInterface = {
			app_id: uuidv4(),
			file: undefined,
		};
		setData("documents", [...data.documents, newDocument]);
	};

	const removeDocument = (id: string) => {
		setData(
			"documents",
			data.documents.filter((d) => d.app_id !== id),
		);
	};

	const addWorkItem = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		transformWorkItem((data) => {
			return {
				...data,
				app_id: uuidv4(),
				status: "Belum Selesai",
				updated_at: new Date(),
				attachment: null,
			};
		});
		postWorkItem(`/activity/${activity.app_id}/workItem`, {
			preserveScroll: true,
			onSuccess: () => {
				router.reload({
					only: ["activity"],
				});
				setWorkInput(false);
			},
		});
	};

	const removeWorkItem = (id: string) => {
		router.delete(`/activity/${activity.app_id}/work-item/${id}`, {
			preserveScroll: true,
			onSuccess: () => {
				setOpenWorkItemRemoveConfirmation(false);
				router.reload({
					only: ["activity"],
				});
			},
		});
	};

	const changeWorkItemStatus = (id: string, status: string) => {
		router.patch(
			`/activity/${activity.app_id}/work-item/${id}`,
			{
				status,
			},
			{
				preserveScroll: true,
				onSuccess: () => {
					router.reload({
						only: ["activity"],
					});
				},
			},
		);
	};

	const addWorkItemAttachment = (id: string, file: File) => {
		router.post(
			`/activity/${activity.app_id}/work-item/${id}/attachment`,
			{
				attachment: file,
			},
			{
				preserveScroll: true,
				onSuccess: () => {
					setOpenWorkAttachment(false);
					router.reload({
						only: ["activity"],
					});
				},
			},
		);
	};

	const saveAsDraft = () => {
		post(`/activity/${activity.app_id}/draft`, {
			preserveScroll: true,
			onSuccess: () => {
				setData("documents", []);
				toast.success("Laporan Kegiatan berhasil disimpan", {
					position: "top-center",
				});
				router.reload({ only: ["activity"] });
			},
		});
	};

	const removeSavedDocument = (id: string) => {
		router.post(
			`/activity/${activity.app_id}/document/${id}`,
			{
				preserveScroll: true,
			},
			{
				onSuccess: () => {
					toast.success("Dokumen berhasil dihapus", {
						position: "top-center",
					});
					router.reload({
						only: ["activity"],
					});
				},
			},
		);
	};

	function finishActivity(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();

		if (
			activity.implementation_results === "" ||
			(activity.implementation_results !== "" &&
				data.implementation_results === "") ||
			activity.documents.length === 0 ||
			(activity.documents.length > 0 && data.documents.length > 0)
		) {
			setOpenFinishConfirmation(false);
			setOpenActivityReportConfirmation(true);
			return;
		}

		const notCompletePayment = activity.paymentTerms.find(
			(payment) => payment.status === "Belum Lunas",
		);
		if (notCompletePayment) {
			setOpenFinishConfirmation(false);
			setOpenPaymentConfirmation(true);
			return;
		}
		transform((data) => {
			return {
				...data,
				work_lists: activity.work_lists,
			};
		});
		post(`/activity/${activity.app_id}/finish`, {
			preserveScroll: true,
			onSuccess: () => {
				toast.success("Kegiatan berhasil diselesaikan", {
					position: "top-center",
				});
				setOpenFinishConfirmation(false);
				router.reload({ only: ["activity"] });
			},
		});
	}

	const getPaymentStatusTag = (status: string) => {
		if (status === "Lunas") {
			return "bg-lime-green text-white";
		}

		return "bg-gray-smoke text-soft-gray";
	};

	const updatePaymentTerm = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		postPayment("/activity/pay", {
			preserveScroll: true,
			onSuccess: () => {
				resetPaymentData();
				setOpenConfirmation(false);
				router.reload({ only: ["activity"] });
			},
		});
	};

	const getPathLocation = () => {
		if (params.get("from") === "eval") {
			return `/activity-evaluation/${activity.app_id}/eval`;
		}
		return "/activity?tab=kegiatan";
	};

	return (
		<div>
			<MobileLayout>
				<div className="relative lg:hidden">
					<div className="absolute inset-x-0 top-10 gap-4 space-y-6 overflow-auto pb-24 font-inter">
						<CustomHeader name="Kegiatan" href={getPathLocation()} />

						<div className="space-y-4 px-5">
							<div className="grid grid-cols-2">
								<div>
									<p className="text-xs text-soft-gray">ID Kegiatan</p>
									<p className="text-sm font-medium text-meteorite">
										{activity.code}
									</p>
								</div>
								<div>
									<p className="text-xs text-soft-gray">Nomor PKS</p>
									<p className="text-sm font-medium text-meteorite">
										{activity.reference_number}
									</p>
								</div>
							</div>
							<div className="space-y-5">
								<div>
									<p className="text-3xl font-medium text-dallas-green-hover">
										{activity.name}
									</p>
								</div>
								<div className="flex justify-between">
									<div>
										<p className="text-xs text-soft-gray">Periode Kerja Sama</p>
										<p className="text-sm font-medium text-meteorite">
											{activity.period_in_numeric} {activity.period_in_text}
										</p>
									</div>
									<div>
										<p className="text-xs text-soft-gray">Mulai</p>
										<p className="text-sm font-medium text-meteorite">
											{formatDate(activity.start_date, {
												dateStyle: "medium",
											})}
										</p>
									</div>
									<div>
										<p className="text-xs text-soft-gray">Selesai</p>
										<p className="text-sm font-medium text-meteorite">
											{formatDate(activity.end_date, {
												dateStyle: "medium",
											})}
										</p>
									</div>
									<div className="my-auto">
										<CustomTag
											classNames={`uppercase py-2 px-[15px] w-fit ${getTagColor(activity.status)}`}
										>
											<p className="text-xs font-semibold">{activity.status}</p>
										</CustomTag>
									</div>
								</div>
							</div>
							<CustomCard className="space-y-4 bg-green-pale shadow-green-card">
								<div className="flex justify-between">
									<div className="space-y-1">
										<p className="text-sm text-soft-gray">Nilai Kerja Sama</p>
										<p className="text-lg font-medium text-dallas-green-hover">
											{formatCurrency(activity.cooperative_value)}
										</p>
									</div>
									<div className="my-auto">
										<Link
											href={`/cooperative-contract/${activity.contract_id}/preview`}
											prefetch="click"
										>
											<CustomButton
												text="Lihat Kerja Sama"
												variant={"outline_ui"}
												useRightIcon
												className="border border-dallas-green-hover bg-green-pale font-semibold text-dallas-green-hover hover:bg-green-pale hover:text-dallas-green-hover"
											/>
										</Link>
									</div>
								</div>
								<div className="grid grid-cols-2">
									<div className="space-y-4">
										<div className="font-inter">
											<p className="text-sm text-soft-gray">Area Kerja Sama</p>
											<p className="font-medium">{activity.cooperative_area}</p>
										</div>
										<div className="font-inter">
											<p className="text-sm text-soft-gray">Aktifitas</p>
											<p className="font-medium">
												{activity.cooperative_activity}
											</p>
										</div>
										<div className="font-inter">
											<p className="text-sm text-soft-gray">Mitra</p>
											<p className="font-medium">{activity.partner_name}</p>
										</div>
									</div>
									<div>
										<p className="text-sm text-soft-gray">Progress</p>
										<div>
											<div className="flex w-full gap-2 border-b py-2">
												<div className="my-auto">
													{(activity.work_list_done /
														activity.work_list_total) *
														100 ===
													100 ? (
														<img
															src="/complete-check.svg"
															alt="Complete Check Icon"
															className="h-5 w-5"
														/>
													) : (
														<img
															src="/not-complete-check.svg"
															alt="Not Complete Check Icon"
															className="h-5 w-5"
														/>
													)}
												</div>
												<div className="w-full">
													<p className="font-medium">Pekerjaan</p>
												</div>
											</div>
											<div className="flex w-full gap-2 border-b py-2">
												<div className="my-auto">
													{activity.status === "Selesai" ? (
														<img
															src="/complete-check.svg"
															alt="Complete Check Icon"
															className="h-5 w-5"
														/>
													) : (
														<img
															src="/not-complete-check.svg"
															alt="Not Complete Check Icon"
															className="h-5 w-5"
														/>
													)}
												</div>
												<div className="w-full">
													<p className="font-medium">Laporan Kegiatan</p>
												</div>
											</div>
											<div className="flex w-full gap-2 py-2">
												<div className="my-auto">
													{activity.paymentTerms.find(
														(payment) => payment.status === "Belum Lunas",
													) ? (
														<img
															src="/not-complete-check.svg"
															alt="Not Complete Check Icon"
															className="h-5 w-5"
														/>
													) : (
														<img
															src="/complete-check.svg"
															alt="Complete Check Icon"
															className="h-5 w-5"
														/>
													)}
												</div>
												<div className="w-full">
													<p className="font-medium">Pembayaran</p>
												</div>
											</div>
										</div>
									</div>
								</div>
								<div className="font-inter">
									<p className="text-sm text-soft-gray">Ruang Lingkup</p>
									<p className="font-medium text-justify hyphens-auto break-words">
										{activity.cooperation_scope}
									</p>
								</div>
							</CustomCard>

							{tab === "detil" && (
								<>
									{/*  ==================== PIC SECTION ====================  */}
									<FormSection name="Penanggung Jawab" className="px-0" />
									<CustomCard className="space-y-4 bg-white shadow-card">
										<div className="space-y-3">
											<p className="font-quicksand font-bold text-blue-process">
												Civitas UI
											</p>
											<div className="grid grid-cols-2 gap-4">
												<div>
													<p className="text-sm text-soft-gray">
														Yang bertandatangan
													</p>
													<p className="font-medium text-meteorite">
														{activity.undersigned_parties_from_university}
													</p>
												</div>
												<div>
													<p className="text-sm text-soft-gray">Jabatan</p>
													<p className="font-medium text-meteorite">
														{activity.university_position}
													</p>
												</div>
											</div>
										</div>
										<div className="space-y-3">
											<p className="font-quicksand font-bold text-blue-process">
												Mitra
											</p>
											<div className="grid grid-cols-2 gap-4">
												<div>
													<p className="text-sm text-soft-gray">
														Yang bertandatangan
													</p>
													<p className="font-medium text-meteorite">
														{activity.undersigned_parties_from_partner}
													</p>
												</div>
												<div>
													<p className="text-sm text-soft-gray">Jabatan</p>
													<p className="font-medium text-meteorite">
														{activity.partner_position}
													</p>
												</div>
											</div>
										</div>
										<div className="space-y-3">
											<p className="font-quicksand font-bold text-blue-process">
												Pelaksana
											</p>
											<div className="grid grid-cols-2 gap-4">
												<div>
													<p className="text-sm text-soft-gray">Pihak</p>
													<p className="font-medium text-meteorite">
														{activity.implementer}
													</p>
												</div>
												<div>
													<p className="text-sm text-soft-gray">PIC</p>
													<p className="font-medium text-meteorite">
														{activity.pic_implementer}
													</p>
												</div>
											</div>
										</div>
									</CustomCard>

									{/*  ==================== PARTNER SECTION ====================  */}
									<FormSection name="Mitra" className="px-0" />
									<CustomCard className="space-y-4 bg-white shadow-card">
										<div>
											<p className="text-sm text-soft-gray">Nama Mitra</p>
											<p className="border-b border-blue-mist pb-2 text-lg font-medium text-blue-process">
												{activity.partner_name}
											</p>
										</div>
										<div className="grid grid-cols-2">
											<div>
												<p className="text-sm text-soft-gray">Jenis Mitra</p>
												<p className="font-medium text-meteorite">
													{activity.partner_type}
												</p>
											</div>
											<div>
												<p className="text-sm text-soft-gray">Email</p>
												<p className="w-40 truncate font-medium text-meteorite">
													{firstPIC.email}
												</p>
											</div>
										</div>
										<div className="grid grid-cols-2">
											<div>
												<p className="text-sm text-soft-gray">Mitra PIC</p>
												<p className="font-medium text-meteorite">
													{firstPIC.name}
												</p>
											</div>
											<div>
												<p className="text-sm text-soft-gray">Jabatan</p>
												<p className="w-40 truncate font-medium text-meteorite">
													{firstPIC.occupation}
												</p>
											</div>
										</div>
										<div>
											<p className="text-sm text-soft-gray">Kontak PIC</p>
											<p className="font-medium text-meteorite">
												{firstPIC.phone_number}
											</p>
										</div>
									</CustomCard>
								</>
							)}

							{tab === "pelaksanaan" && (
								<div className="space-y-4">
									<FormSection
										name="Laporan Kegiatan"
										useAnotherElement
										className="px-0"
									>
										<a
											download
											href={"/private/format-laporan-kegiatan.docx"}
											rel="noreferrer"
											className="my-auto"
										>
											<div className="flex gap-4">
												<p className="text-sm font-medium text-blue-process">
													Unduh Format
												</p>
												<img
													src="/blue-download.svg"
													alt="Blue Download Icon"
													className="h-5 w-5"
												/>
											</div>
										</a>
									</FormSection>

									<CustomCard className="space-y-4">
										{activity.status !== "Selesai" ? (
											<CustomTextarea
												labelID="implementation-result"
												inputID="implementation-result"
												labelName="Hasil Pelaksanaan"
												onChangeInput={(e) =>
													setData("implementation_results", e.target.value)
												}
												disabled={
													userRole === "approver" || userRole === "supervisor"
												}
												defaultValue={data.implementation_results}
											/>
										) : (
											<>
												<label
													htmlFor="implementation-result-label"
													className="text-xs text-soft-gray"
												>
													Hasil Pelaksanaan
												</label>
												<p className=" text-soft-gray text-sm">
													{data.implementation_results}
												</p>
											</>
										)}

										{activity.status !== "Selesai" &&
											data.documents.map((document, index) => (
												<div key={document.app_id} className="flex gap-4">
													<CustomUploader
														text="Dokumen Kegiatan"
														info="Ukuran file maksimal 10MB, file yang dapat diupload, PDF/DOC"
														accept=".pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
														onChange={(e) => {
															handleDocumentChange(
																document.app_id,
																"file",
																e.target?.files?.[0],
															);
														}}
														data={document.file}
														disabled={
															userRole === "approver" ||
															userRole === "supervisor"
														}
													/>
													{document.file && (
														<button
															type="button"
															onClick={() => removeDocument(document.app_id)}
														>
															<img src="/trash.svg" alt="Trash Icon" />
														</button>
													)}
												</div>
											))}

										<div className="space-y-3">
											{activity.documents.map((document) => (
												<div key={document.app_id} className="flex gap-4">
													<a
														target="_blank"
														href={`/private/activity-document/${document.name}`}
														rel="noreferrer"
														className="w-full"
													>
														<CustomFilePreview>
															<div>
																<p className="text-sm text-soft-gray">
																	Dokumen Kegiatan
																</p>
																<p className="text-sm text-meteorite">
																	{document.name}
																</p>
															</div>
														</CustomFilePreview>
													</a>
													{activity.status !== "Selesai" &&
														(userRole === "inisiator_eksekutor" ||
															userRole === "eksekutor") && (
															<button
																type="button"
																onClick={() =>
																	removeSavedDocument(document.app_id)
																}
															>
																<img src="/trash.svg" alt="Trash Icon" />
															</button>
														)}
												</div>
											))}
										</div>

										{activity.status !== "Selesai" && (
											<div className="flex justify-end gap-2">
												{(userRole === "inisiator_eksekutor" ||
													userRole === "eksekutor") && (
													<CustomButton
														text="Simpan"
														variant={"primary_ui"}
														onClick={() => saveAsDraft()}
														className="bg-dallas-green text-white hover:bg-dallas-green cursor-pointer w-fit"
													/>
												)}
												<CustomButton
													text="+Tambah Dokumen"
													variant={"outline_ui"}
													className="w-fit"
													onClick={addDocument}
													disabled={
														userRole === "approver" || userRole === "supervisor"
													}
												/>
											</div>
										)}
									</CustomCard>

									<FormSection
										name="Daftar Pekerjaan"
										className="px-0"
										useAnotherElement
									>
										{activity.status !== "Selesai" && (
											<div className="my-auto flex gap-4">
												<button
													type="button"
													disabled={
														userRole === "approver" || userRole === "supervisor"
													}
													onClick={() => setWorkInput(true)}
												>
													<p className="text-sm font-medium text-blue-process">
														+ Tambah Pekerjaan
													</p>
												</button>
											</div>
										)}
									</FormSection>

									<div className="relative w-full">
										<Progress
											value={
												(activity.work_list_done / activity.work_list_total) *
												100
											}
											className={`h-[23px] bg-progress-bar ${activity.status === "Selesai" ? "[&>div]:bg-dallas-green" : "[&>div]:bg-blue-process"}`}
										/>
										<span
											className={`absolute inset-1 flex items-end justify-end pr-2 text-xs font-medium ${activity.work_list_pending === 0 ? "text-white" : "text-meteorite"}`}
										>
											{activity.work_lists.length > 0
												? (
														(activity.work_list_done /
															activity.work_list_total) *
														100
													).toFixed(0)
												: "0"}
											%
										</span>
									</div>

									{workInput && (
										<CustomCard className="border border-blue-ui space-y-4">
											<form
												onSubmit={addWorkItem}
												id="work-item-form"
												className="space-y-4"
											>
												<div>
													<CustomLabelInput
														inputID="work-list-name"
														labelID="work-list-name"
														labelName="Nama Pekerjaan"
														onChangeInput={(e) =>
															setWorkItemData("name", e.target.value)
														}
													/>
												</div>
												<CustomButton
													variant={"outline_ui"}
													type="submit"
													text="+Tambahkan"
													className="w-fit"
													form="work-item-form"
												/>
											</form>
										</CustomCard>
									)}

									{activity.work_lists?.map((workItem) => (
										<div
											key={workItem.app_id}
											className="flex flex-col gap-4 relative"
										>
											<Accordion
												type="single"
												collapsible
												className="w-full rounded-[15px] bg-white px-[23px] py-[17px] shadow-card"
											>
												<div className="absolute top-6">
													<div className="flex gap-4">
														<Checkbox
															isUseSmallIcon={true}
															id={workItem.app_id}
															checked={workItem.status === "Selesai"}
															onCheckedChange={(e) => {
																if (e === true) {
																	changeWorkItemStatus(
																		workItem.app_id,
																		"Selesai",
																	);
																} else {
																	changeWorkItemStatus(
																		workItem.app_id,
																		"Belum Selesai",
																	);
																}
															}}
															disabled={activity.status === "Selesai"}
															className="h-[22px] w-[22px] bg-blue-pale border border-blue-ui rounded-full data-[state=checked]:border-blue-ui data-[state=checked]:bg-blue-ui data-[state=checked]:text-white"
														/>

														<p className="text-meteorite font-medium text-sm">
															{workItem.name}
														</p>
													</div>
												</div>

												<AccordionItem value="item-1">
													<AccordionTrigger className="py-2">
														<p className="font-medium" />
													</AccordionTrigger>
													<AccordionContent className="space-y-5 pt-4">
														<div className="flex justify-between">
															<div className="space-y-1">
																<p className="text-sm text-soft-gray">Status</p>
																<p className="text-sm font-medium">
																	{workItem.status}
																</p>
															</div>
															<div className="space-y-1">
																<p className="text-sm text-soft-gray">Update</p>
																<p className="text-sm font-medium">
																	{formatDate(workItem.updated_at as Date, {
																		dateStyle: "medium",
																	})}
																</p>
															</div>
															{activity.status !== "Selesai" && (
																<div className="space-y-1">
																	<CustomButton
																		variant={"outline_ui"}
																		type="button"
																		text="+ Lampiran"
																		onClick={() => {
																			setWorkItemID(workItem.app_id);
																			setWorkItemName(workItem.name);
																			setWorkItemAttachment(undefined);
																			setOpenWorkAttachment(true);
																		}}
																		className="bg-blue-light w-fit border border-blue-process"
																	/>
																</div>
															)}
														</div>
														{workItem.attachments &&
															workItem?.attachments?.length > 0 && (
																<div className="space-y-3">
																	{workItem.attachments.map((attachment) => (
																		<div key={attachment.app_id}>
																			<a
																				target="_blank"
																				href={`/private/activity-work-attachment/${attachment.name}`}
																				rel="noreferrer"
																			>
																				<CustomFilePreview>
																					<div>
																						<p className="text-sm text-meteorite">
																							{attachment.name}
																						</p>
																					</div>
																				</CustomFilePreview>
																			</a>
																		</div>
																	))}
																</div>
															)}
														{activity.status !== "Selesai" && (
															<CustomButton
																variant={"primary_ui"}
																type="button"
																text="Hapus Pekerjaan"
																onClick={() => {
																	setWorkItemName(workItem.name);
																	setWorkItemID(workItem.app_id);
																	setOpenWorkItemRemoveConfirmation(true);
																}}
																className="bg-warm-red-hover w-fit hover:bg-warm-red-hover"
															/>
														)}
													</AccordionContent>
												</AccordionItem>
											</Accordion>
										</div>
									))}

									{userRole !== "approver" &&
										activity.work_lists.length > 0 &&
										activity.status !== "Selesai" && (
											<CustomButton
												text="Selesaikan Kegiatan"
												variant={"primary_ui"}
												onClick={() => setOpenFinishConfirmation(true)}
												className="bg-dallas-green text-white hover:bg-dallas-green"
											/>
										)}

									{/*  ==================== WORK ITEM ATTACHMENT DIALOG ====================  */}
									<Dialog
										open={openWorkAttachment}
										onOpenChange={setOpenWorkAttachment}
									>
										<DialogContent className="w-[400px] rounded-2xl border-none px-4 sm:max-w-[400px] [&>button]:hidden">
											<DialogHeader>
												<DialogTitle className="font-medium">
													Pekerjaan
												</DialogTitle>
												<DialogDescription hidden />
											</DialogHeader>
											<div className="space-y-8">
												<p>{workItemName}</p>
												<CustomUploader
													text="Dokumen Pekerjaan"
													info="Ukuran file maksimal 10MB, file yang dapat diupload, JPG/PNG"
													accept="image/jpeg,image/png"
													onChange={(e) => {
														const file = e.target?.files?.[0];
														const maximumSize = 10485760; // 10MB
														if (file && file.size > maximumSize) {
															e.target.value = "";
															return;
														}
														setWorkItemAttachment(file);
													}}
													data={workItemAttachment}
												/>
												<CustomButton
													text="Simpan"
													variant="primary_ui"
													onClick={() =>
														addWorkItemAttachment(
															workItemID as string,
															workItemAttachment as File,
														)
													}
													className="bg-dallas-green-hover text-white-mist hover:bg-dallas-green-hover"
												/>
											</div>
										</DialogContent>
									</Dialog>

									{/*  ==================== WORK ITEM REMOVE CONFIRMATION DIALOG ====================  */}
									<Dialog
										open={openWorkItemRemoveConfirmation}
										onOpenChange={setOpenWorkItemRemoveConfirmation}
									>
										<DialogContent className="w-[400px] rounded-2xl border-none px-4 sm:max-w-[400px] [&>button]:hidden">
											<DialogHeader hidden>
												<DialogTitle hidden />
												<DialogDescription hidden />
											</DialogHeader>
											<div className="space-y-8">
												<div className="flex flex-col items-center justify-center">
													<img
														src="/warning-dialog.svg"
														alt="Warning Confirmation Icon"
													/>
													<div className="space-y-3">
														<p className="text-center font-medium text-meteorite">
															Hapus Pekerjaan
														</p>
														<p className="text-center text-sm text-meteorite">
															Apakah Anda yakin untuk menghapus pekerjaan{" "}
															<span className="font-bold">{workItemName}</span>?
														</p>
													</div>
												</div>

												<div className="flex w-full gap-2">
													<CustomButton
														text="Ya, Hapus"
														variant="primary_ui"
														className="bg-mist-grey text-soft-gray hover:bg-mist-grey"
														onClick={() => removeWorkItem(workItemID as string)}
													/>
													<CustomButton
														text="Tidak"
														variant="primary_ui"
														onClick={() =>
															setOpenWorkItemRemoveConfirmation(false)
														}
														className="bg-dallas-green-hover text-white-mist hover:bg-dallas-green-hover"
													/>
												</div>
											</div>
										</DialogContent>
									</Dialog>

									{/*  ==================== FINISH ACTIVITY CONFIRMATION DIALOG ====================  */}
									<Dialog
										open={openFinishConfirmation}
										onOpenChange={setOpenFinishConfirmation}
									>
										<DialogContent className="w-[400px] rounded-2xl border-none px-4 sm:max-w-[400px] [&>button]:hidden">
											<DialogHeader hidden>
												<DialogTitle hidden />
												<DialogDescription hidden />
											</DialogHeader>
											<form onSubmit={finishActivity} id="finish-activity">
												<div className="space-y-8">
													<div className="flex flex-col items-center justify-center">
														<img
															src="/warning-dialog.svg"
															alt="Warning Confirmation Icon"
														/>
														<div className="space-y-3">
															<p className="text-center font-medium text-meteorite">
																Selesaikan Kegiatan
															</p>
															<p className="text-center text-sm text-meteorite">
																Kemajuan pekerjaan pada kegiatan ini{" "}
																<span className="font-bold">
																	{(
																		(activity.work_list_done /
																			activity.work_list_total) *
																		100
																	).toFixed(0)}
																</span>
																%. Apakah Anda yakin ingin menyelesaikan
																kegiatan ini ?
															</p>
														</div>
													</div>

													<div className="flex w-full gap-2">
														<CustomButton
															text="Tidak"
															variant="primary_ui"
															disabled={processing}
															type="button"
															className="bg-mist-grey text-soft-gray hover:bg-mist-grey"
															onClick={() => setOpenFinishConfirmation(false)}
														/>
														<CustomButton
															text="Ya, Selesaikan"
															variant="primary_ui"
															type="submit"
															disabled={processing}
															form="finish-activity"
															className="bg-dallas-green-hover text-white-mist hover:bg-dallas-green-hover"
														/>
													</div>
												</div>
											</form>
										</DialogContent>
									</Dialog>

									{/*  ==================== NOT COMPLETE REPORT ACTIVITY CONFIRMATION DIALOG ====================  */}
									<Dialog
										open={openActivityReportConfirmation}
										onOpenChange={setOpenActivityReportConfirmation}
									>
										<DialogContent className="w-[400px] rounded-2xl border-none px-4 sm:max-w-[400px] [&>button]:hidden">
											<DialogHeader hidden>
												<DialogTitle hidden />
												<DialogDescription hidden />
											</DialogHeader>
											<div className="space-y-8">
												<div className="flex flex-col items-center justify-center">
													<img
														src="/warning-dialog.svg"
														alt="Warning Confirmation Icon"
													/>
													<div className="space-y-3">
														<p className="text-center font-medium text-meteorite">
															Laporan Kegiatan
														</p>
														<p className="text-center text-sm text-meteorite">
															Laporan Kegiatan belum lengkap, harap lengkapi dan{" "}
															{""}
															<b>simpan</b>{" "}
															{data.implementation_results === ""
																? "Hasil Pelaksanaan"
																: "Dokumen Laporan Kegiatan"}
														</p>
													</div>
												</div>

												<CustomButton
													text="Cek Kembali"
													variant="primary_ui"
													type="button"
													className="bg-mist-grey text-soft-gray hover:bg-mist-grey"
													onClick={() => {
														setOpenActivityReportConfirmation(false);
														setOpenFinishConfirmation(false);
													}}
												/>
											</div>
										</DialogContent>
									</Dialog>

									{/*  ==================== NOT COMPLETE PAYMENT CONFIRMATION DIALOG ====================  */}
									<Dialog
										open={openPaymentConfirmation}
										onOpenChange={setOpenPaymentConfirmation}
									>
										<DialogContent className="w-[400px] rounded-2xl border-none px-4 sm:max-w-[400px] [&>button]:hidden">
											<DialogHeader hidden>
												<DialogTitle hidden />
												<DialogDescription hidden />
											</DialogHeader>
											<div className="space-y-8">
												<div className="flex flex-col items-center justify-center">
													<img
														src="/warning-dialog.svg"
														alt="Warning Confirmation Icon"
													/>
													<div className="space-y-3">
														<p className="text-center font-medium text-meteorite">
															Pembayaran
														</p>
														<p className="text-center text-sm text-meteorite">
															Pembayaran belum lunas, harap selesaikan
															pembayaran untuk menyelesaikan kegiatan.
														</p>
													</div>
												</div>

												<CustomButton
													text="Cek Kembali"
													variant="primary_ui"
													type="button"
													className="bg-mist-grey text-soft-gray hover:bg-mist-grey"
													onClick={() => {
														setOpenPaymentConfirmation(false);
														setOpenFinishConfirmation(false);
													}}
												/>
											</div>
										</DialogContent>
									</Dialog>
								</div>
							)}

							{tab === "pembayaran" && (
								<div className="space-y-4">
									<FormSection name="Term Pembayaran" className="px-0" />

									{activity.paymentTerms.length === 0 && (
										<p className="text-center py-4 text-soft-gray">
											Tidak ada Term Pembayaran
										</p>
									)}

									{activity.paymentTerms?.map((paymentTerm) => (
										<CustomCard key={paymentTerm.app_id}>
											<div
												key={paymentTerm.app_id}
												className="flex flex-col gap-6"
											>
												<div className="flex justify-between">
													<p className="my-auto font-bold">
														{paymentTerm.name}
													</p>
													<CustomTag
														classNames={`py-2 px-[15px] ${getPaymentStatusTag(
															paymentTerm.status,
														)}`}
													>
														<p className="text-sm">{paymentTerm.status}</p>
													</CustomTag>
												</div>
												<div className="grid grid-cols-3">
													<div>
														<p className="text-sm text-soft-gray">Jumlah</p>
														<p className="font-medium text-meteorite">
															{formatCurrency(Number(paymentTerm.amount))}
														</p>
													</div>
													<div>
														<p className="text-sm text-soft-gray">
															Jatuh Tempo
														</p>
														<p className="font-medium text-meteorite">
															{formatDate(paymentTerm.due_date, {
																dateStyle: "medium",
															})}
														</p>
													</div>
													<div>
														<p className="text-sm text-soft-gray">Pelunasan</p>
														<p className="font-medium text-meteorite">
															{paymentTerm.payment_date === null
																? "-"
																: formatDate(paymentTerm.payment_date, {
																		dateStyle: "medium",
																	})}
														</p>
													</div>
												</div>
												{paymentTerm.status === "Belum Lunas" &&
													userRole === "approver" && (
														<div>
															<div className="w-fit">
																<CustomButton
																	text="Konfirmasi Pembayaran"
																	variant={"outline_ui"}
																	onClick={() => {
																		setPaymentDetail(paymentTerm);
																		setPaymentData(
																			"app_id",
																			paymentTerm?.app_id as string,
																		);
																		setOpenConfirmation(true);
																	}}
																	className="text-blue-process"
																/>
															</div>
															<Dialog
																open={openConfirmation}
																onOpenChange={setOpenConfirmation}
															>
																<DialogContent className="w-[400px] rounded-2xl border-none p-8 sm:max-w-[400px] [&>button]:hidden">
																	<DialogHeader>
																		<DialogTitle className="font-inter font-medium">
																			Konfirmasi Pembayaran
																		</DialogTitle>
																		<DialogDescription hidden />
																	</DialogHeader>
																	<div className="space-y-8">
																		<div className="space-y-4">
																			<p className="font-quicksand font-bold">
																				{paymentDetail?.name}
																			</p>

																			<div className="space-y-8">
																				<div>
																					<p className="text-soft-gray">
																						Jumlah yang harus dibayarkan
																					</p>
																					<p className="font-medium text-meteorite">
																						{formatCurrency(
																							paymentDetail?.amount as number,
																						)}
																					</p>
																				</div>
																				<div className="grid grid-cols-2">
																					<div>
																						<p className="text-soft-gray">
																							Sisa Pembayaran
																						</p>
																						<p className="font-medium text-meteorite">
																							{formatCurrency(
																								activity.remaining_payment,
																							)}
																						</p>
																					</div>
																					<div>
																						<p className="text-soft-gray">
																							Jatuh Tempo
																						</p>
																						<p className="font-medium text-meteorite">
																							{formatDate(
																								paymentTerm.due_date,
																								{
																									dateStyle: "medium",
																								},
																							)}
																						</p>
																					</div>
																				</div>
																			</div>

																			<form
																				className="space-y-8"
																				id="payment-form"
																				onSubmit={updatePaymentTerm}
																			>
																				<CustomCurrencyInput
																					labelID="paid-amount"
																					inputID="paid-amount"
																					labelName="Nominal"
																					onValueChange={(e) =>
																						setPaymentData(
																							"nominal",
																							e as string,
																						)
																					}
																				/>
																				<CustomUploader
																					text="Unggah Bukti Pembayaran"
																					info="Ukuran file maksimal 10MB, file yang dapat diupload, PDF/DOC"
																					onChange={(e) => {
																						const file = e.target?.files?.[0];
																						const maximumSize = 5242880; // 5MB
																						if (
																							file &&
																							file.size > maximumSize
																						) {
																							e.target.value = "";
																							return;
																						}
																						setPaymentData(
																							"proof_of_payment",
																							file,
																						);
																					}}
																					data={paymentData.proof_of_payment}
																					accept="image/jpeg,image/png"
																				/>

																				<div className="flex w-full gap-2">
																					<CustomButton
																						text="Batal"
																						variant="primary_ui"
																						type="button"
																						onClick={() => {
																							setOpenConfirmation(false);
																							resetPaymentData();
																						}}
																						className="bg-mist-grey text-soft-gray hover:bg-mist-grey"
																					/>
																					<CustomButton
																						text="Ya, Simpan"
																						variant="primary_ui"
																						type="submit"
																						form="payment-form"
																						className="bg-dallas-green-hover hover:bg-dallas-green-hover"
																					/>
																				</div>
																			</form>
																		</div>
																	</div>
																</DialogContent>
															</Dialog>
														</div>
													)}

												{paymentTerm.status === "Lunas" && (
													<a
														target="_blank"
														href={`/private/payment-term/${paymentTerm.proof_of_payment}`}
														rel="noreferrer"
													>
														<CustomFilePreview>
															<div>
																<p className="text-sm text-soft-gray">
																	Bukti Bayar
																</p>
																<p className="text-sm font-medium text-meteorite">
																	{paymentTerm.proof_of_payment}
																</p>
															</div>
														</CustomFilePreview>
													</a>
												)}
											</div>
										</CustomCard>
									))}
								</div>
							)}
						</div>
					</div>
					<CustomTabGroup
						tabs={[
							{
								id: "detil",
								value: "detil",
								name: "Detil",
							},
							{
								id: "pelaksanaan",
								value: "pelaksanaan",
								name: "Pelaksanaan",
							},
							{
								id: "pembayaran",
								value: "pembayaran",
								name: "Pembayaran",
							},
						]}
						defaultValue={tab as string}
						onValueChange={(e) => setTab(e)}
						className="bottom-2"
					/>
				</div>
			</MobileLayout>

			<DesktopLayout isUseDefaultNavigation={false}>
				<div className="flex flex-col gap-5 px-[180px] pt-10 pb-20">
					<div className="w-[750px]">
						<CustomBreadcrumbDesktop
							text="Kerja Sama"
							className="text-blue-process"
							href={getPathLocation()}
						/>
						<p className="font-quicksand text-2xl font-bold text-blue-ui-dark text-justify hyphens-auto break-words">
							{activity.name}
						</p>
					</div>

					<div className="grid grid-cols-2 gap-x-[15px] items-stretch">
						<div className="space-y-4 flex flex-col">
							<div className="grid grid-cols-2">
								<div>
									<p className="text-xs text-soft-gray">ID Kegiatan</p>
									<p className="text-sm font-medium text-meteorite">
										{activity.code}
									</p>
								</div>
								<div>
									<p className="text-xs text-soft-gray">Nomor PKS</p>
									<p className="text-sm font-medium text-meteorite">
										{activity.reference_number}
									</p>
								</div>
							</div>
							<CustomCard className="space-y-4 bg-green-pale shadow-green-card flex-1">
								<div className="flex justify-between">
									<div className="space-y-1">
										<p className="text-sm text-soft-gray">Nilai Kerja Sama</p>
										<p className="text-lg font-medium text-dallas-green-hover">
											{formatCurrency(activity.cooperative_value)}
										</p>
									</div>
									<div className="my-auto">
										<Link
											href={`/cooperative-contract/${activity.contract_id}/preview`}
											prefetch="click"
										>
											<CustomButton
												text="Lihat Kerja Sama"
												variant={"outline_ui"}
												useRightIcon
												className="border border-dallas-green-hover bg-green-pale font-semibold text-dallas-green-hover hover:bg-green-pale hover:text-dallas-green-hover"
											/>
										</Link>
									</div>
								</div>
								<div className="space-y-4 grid grid-cols-3">
									<div className="font-inter">
										<p className="text-sm text-soft-gray">Area Kerja Sama</p>
										<p className="font-medium">{activity.cooperative_area}</p>
									</div>
									<div className="font-inter">
										<p className="text-sm text-soft-gray">Aktifitas</p>
										<p className="font-medium">
											{activity.cooperative_activity}
										</p>
									</div>
									<div className="font-inter">
										<p className="text-sm text-soft-gray">Mitra</p>
										<p className="font-medium">{activity.partner_name}</p>
									</div>
								</div>
								<div className="font-inter">
									<p className="text-sm text-soft-gray">Ruang Lingkup</p>
									<p className="font-medium text-justify hyphens-auto break-words">
										{activity.cooperation_scope}
									</p>
								</div>
							</CustomCard>
						</div>
						<div className="space-y-4 flex flex-col">
							<div className="flex justify-between">
								<div>
									<p className="text-xs text-soft-gray">Periode Kerja Sama</p>
									<p className="text-sm font-medium text-meteorite">
										{activity.period_in_numeric} {activity.period_in_text}
									</p>
								</div>
								<div>
									<p className="text-xs text-soft-gray">Mulai</p>
									<p className="text-sm font-medium text-meteorite">
										{formatDate(activity.start_date, {
											dateStyle: "medium",
										})}
									</p>
								</div>
								<div>
									<p className="text-xs text-soft-gray">Selesai</p>
									<p className="text-sm font-medium text-meteorite">
										{formatDate(activity.end_date, {
											dateStyle: "medium",
										})}
									</p>
								</div>
								<div className="my-auto">
									<CustomTag
										classNames={`uppercase py-2 px-[15px] w-fit ${getTagColor(activity.status)}`}
									>
										<p className="text-xs font-semibold">{activity.status}</p>
									</CustomTag>
								</div>
							</div>
							<CustomCard className="space-y-4 bg-green-pale shadow-green-card flex-1">
								<div>
									<p className="text-sm text-soft-gray">Progress</p>
									<div>
										<div className="flex w-full gap-2 border-b py-3">
											<div className="my-auto">
												{(activity.work_list_done / activity.work_list_total) *
													100 ===
												100 ? (
													<img
														src="/complete-check.svg"
														alt="Complete Check Icon"
														className="h-5 w-5"
													/>
												) : (
													<img
														src="/not-complete-check.svg"
														alt="Not Complete Check Icon"
														className="h-5 w-5"
													/>
												)}
											</div>
											<div className="w-full">
												<p className="font-medium">Pekerjaan</p>
											</div>
										</div>
										<div className="flex w-full gap-2 border-b py-3">
											<div className="my-auto">
												{activity.status === "Selesai" ? (
													<img
														src="/complete-check.svg"
														alt="Complete Check Icon"
														className="h-5 w-5"
													/>
												) : (
													<img
														src="/not-complete-check.svg"
														alt="Not Complete Check Icon"
														className="h-5 w-5"
													/>
												)}
											</div>
											<div className="w-full">
												<p className="font-medium">Laporan Kegiatan</p>
											</div>
										</div>
										<div className="flex w-full gap-2 py-3">
											<div className="my-auto">
												{activity.paymentTerms.find(
													(payment) => payment.status === "Belum Lunas",
												) ? (
													<img
														src="/not-complete-check.svg"
														alt="Not Complete Check Icon"
														className="h-5 w-5"
													/>
												) : (
													<img
														src="/complete-check.svg"
														alt="Complete Check Icon"
														className="h-5 w-5"
													/>
												)}
											</div>
											<div className="w-full">
												<p className="font-medium">Pembayaran</p>
											</div>
										</div>
									</div>
								</div>
							</CustomCard>
						</div>
					</div>

					{tab === "detil" && (
						<div className="grid grid-cols-2 gap-x-[15px]">
							{/*  ==================== PIC SECTION ====================  */}
							<CustomCard className="space-y-4 bg-white shadow-card">
								<FormSection name="Penanggung Jawab" className="px-0" />
								<div className="space-y-3">
									<p className="font-quicksand font-bold text-blue-process">
										Civitas UI
									</p>
									<div className="grid grid-cols-2 gap-4">
										<div>
											<p className="text-sm text-soft-gray">
												Yang bertandatangan
											</p>
											<p className="font-medium text-meteorite">
												{activity.undersigned_parties_from_university}
											</p>
										</div>
										<div>
											<p className="text-sm text-soft-gray">Jabatan</p>
											<p className="font-medium text-meteorite">
												{activity.university_position}
											</p>
										</div>
									</div>
								</div>
								<div className="space-y-3">
									<p className="font-quicksand font-bold text-blue-process">
										Mitra
									</p>
									<div className="grid grid-cols-2 gap-4">
										<div>
											<p className="text-sm text-soft-gray">
												Yang bertandatangan
											</p>
											<p className="font-medium text-meteorite">
												{activity.undersigned_parties_from_partner}
											</p>
										</div>
										<div>
											<p className="text-sm text-soft-gray">Jabatan</p>
											<p className="font-medium text-meteorite">
												{activity.partner_position}
											</p>
										</div>
									</div>
								</div>
								<div className="space-y-3">
									<p className="font-quicksand font-bold text-blue-process">
										Pelaksana
									</p>
									<div className="grid grid-cols-2 gap-4">
										<div>
											<p className="text-sm text-soft-gray">Pihak</p>
											<p className="font-medium text-meteorite">
												{activity.implementer}
											</p>
										</div>
										<div>
											<p className="text-sm text-soft-gray">PIC</p>
											<p className="font-medium text-meteorite">
												{activity.pic_implementer}
											</p>
										</div>
									</div>
								</div>
							</CustomCard>

							{/*  ==================== PARTNER SECTION ====================  */}
							<CustomCard className="space-y-4 bg-white shadow-card">
								<FormSection name="Mitra" className="px-0" />
								<div>
									<p className="text-sm text-soft-gray">Nama Mitra</p>
									<p className="border-b border-blue-mist pb-2 text-lg font-medium text-blue-process">
										{activity.partner_name}
									</p>
								</div>
								<div className="grid grid-cols-2">
									<div>
										<p className="text-sm text-soft-gray">Jenis Mitra</p>
										<p className="font-medium text-meteorite">
											{activity.partner_type}
										</p>
									</div>
									<div>
										<p className="text-sm text-soft-gray">Email</p>
										<p className="w-56 truncate font-medium text-meteorite">
											{firstPIC.email}
										</p>
									</div>
								</div>
								<div className="grid grid-cols-2">
									<div>
										<p className="text-sm text-soft-gray">Mitra PIC</p>
										<p className="font-medium text-meteorite">
											{firstPIC.name}
										</p>
									</div>
									<div>
										<p className="text-sm text-soft-gray">Jabatan</p>
										<p className="w-40 truncate font-medium text-meteorite">
											{firstPIC.occupation}
										</p>
									</div>
								</div>
								<div>
									<p className="text-sm text-soft-gray">Kontak PIC</p>
									<p className="font-medium text-meteorite">
										{firstPIC.phone_number}
									</p>
								</div>
							</CustomCard>
						</div>
					)}

					{tab === "pelaksanaan" && (
						<div className="grid grid-cols-2 gap-x-[15px]">
							<CustomCard className="space-y-4">
								<FormSection
									name="Laporan Kegiatan"
									useAnotherElement
									className="px-0"
								>
									<a
										download
										href={"/private/format-laporan-kegiatan.docx"}
										rel="noreferrer"
										className="my-auto"
									>
										<div className="flex gap-4">
											<p className="text-sm font-medium text-blue-process">
												Unduh Format
											</p>
											<img
												src="/blue-download.svg"
												alt="Blue Download Icon"
												className="h-5 w-5"
											/>
										</div>
									</a>
								</FormSection>
								{activity.status !== "Selesai" ? (
									<CustomTextarea
										labelID="implementation-result"
										inputID="implementation-result"
										labelName="Hasil Pelaksanaan"
										onChangeInput={(e) =>
											setData("implementation_results", e.target.value)
										}
										disabled={
											userRole === "approver" || userRole === "supervisor"
										}
										defaultValue={data.implementation_results}
									/>
								) : (
									<>
										<label
											htmlFor="implementation-result-label"
											className="text-xs text-soft-gray"
										>
											Hasil Pelaksanaan
										</label>
										<p className=" text-soft-gray text-sm">
											{data.implementation_results}
										</p>
									</>
								)}

								{data.documents.map((document) => (
									<div key={document.app_id} className="flex gap-4">
										<CustomUploader
											text="Dokumen Kegiatan"
											info="Ukuran file maksimal 10MB, file yang dapat diupload, PDF/DOC"
											accept=".pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
											onChange={(e) => {
												handleDocumentChange(
													document.app_id,
													"file",
													e.target?.files?.[0],
												);
											}}
											data={document.file}
										/>
										{document.file && (
											<button
												type="button"
												onClick={() => removeDocument(document.app_id)}
											>
												<img src="/trash.svg" alt="Trash Icon" />
											</button>
										)}
									</div>
								))}

								<div className="space-y-3">
									{activity.documents.map((document) => (
										<div key={document.app_id} className="flex gap-4">
											<a
												target="_blank"
												href={`/private/activity-document/${document.name}`}
												rel="noreferrer"
												className="w-full"
											>
												<CustomFilePreview>
													<div>
														<p className="text-sm text-soft-gray">
															Dokumen Kegiatan
														</p>
														<p className="text-sm text-meteorite">
															{document.name}
														</p>
													</div>
												</CustomFilePreview>
											</a>
											{activity.status !== "Selesai" &&
												(userRole === "inisiator_eksekutor" ||
													userRole === "eksekutor") && (
													<button
														type="button"
														onClick={() => removeSavedDocument(document.app_id)}
													>
														<img src="/trash.svg" alt="Trash Icon" />
													</button>
												)}
										</div>
									))}
								</div>
								{activity.status !== "Selesai" && (
									<div className="flex justify-end gap-2">
										{(userRole === "inisiator_eksekutor" ||
											userRole === "eksekutor") && (
											<CustomButton
												text="Simpan"
												variant={"primary_ui"}
												onClick={() => saveAsDraft()}
												className="bg-dallas-green text-white hover:bg-dallas-green cursor-pointer w-fit"
											/>
										)}
										<CustomButton
											text="+Tambah Dokumens"
											variant={"outline_ui"}
											className="w-fit"
											onClick={addDocument}
											disabled={
												userRole === "approver" || userRole === "supervisor"
											}
										/>
									</div>
								)}
							</CustomCard>

							<CustomCard className="space-y-4">
								<FormSection
									name="Daftar Pekerjaan"
									className="px-0"
									useAnotherElement
								>
									{activity.status !== "Selesai" && (
										<div className="my-auto flex gap-4">
											<button
												type="button"
												onClick={() => setWorkInput(true)}
												disabled={
													userRole === "approver" || userRole === "supervisor"
												}
											>
												<p className="text-sm font-medium text-blue-process">
													+ Tambah Pekerjaan
												</p>
											</button>
										</div>
									)}
								</FormSection>

								<div className="relative w-full">
									<Progress
										value={
											(activity.work_list_done / activity.work_list_total) * 100
										}
										className={`h-[23px] bg-progress-bar ${activity.status === "Selesai" ? "[&>div]:bg-dallas-green" : "[&>div]:bg-blue-process"}`}
									/>
									<span
										className={`absolute inset-1 flex items-end justify-end pr-2 text-xs font-medium ${activity.work_list_pending === 0 ? "text-white" : "text-meteorite"}`}
									>
										{activity.work_lists.length > 0
											? (
													(activity.work_list_done / activity.work_list_total) *
													100
												).toFixed(0)
											: "0"}
										%
									</span>
								</div>

								{workInput && (
									<CustomCard className="border border-blue-ui space-y-4">
										<form
											onSubmit={addWorkItem}
											id="work-item-form"
											className="space-y-4"
										>
											<div>
												<CustomLabelInput
													inputID="work-list-name"
													labelID="work-list-name"
													labelName="Nama Pekerjaan"
													onChangeInput={(e) =>
														setWorkItemData("name", e.target.value)
													}
												/>
											</div>
											<CustomButton
												variant={"outline_ui"}
												type="submit"
												text="+Tambahkan"
												className="w-fit"
												form="work-item-form"
											/>
										</form>
									</CustomCard>
								)}

								{activity.work_lists?.map((workItem) => (
									<div
										key={workItem.app_id}
										className="flex flex-col gap-4 relative"
									>
										<Accordion
											type="single"
											collapsible
											className="w-full rounded-[15px] bg-white px-[23px] py-[17px] shadow-card"
										>
											<div className="absolute top-6">
												<div className="flex gap-4">
													<Checkbox
														isUseSmallIcon={true}
														id={workItem.app_id}
														checked={workItem.status === "Selesai"}
														onCheckedChange={(e) => {
															if (e === true) {
																changeWorkItemStatus(
																	workItem.app_id,
																	"Selesai",
																);
															} else {
																changeWorkItemStatus(
																	workItem.app_id,
																	"Belum Selesai",
																);
															}
														}}
														disabled={activity.status === "Selesai"}
														className="h-[22px] w-[22px] bg-blue-pale border border-blue-ui rounded-full data-[state=checked]:border-blue-ui data-[state=checked]:bg-blue-ui data-[state=checked]:text-white"
													/>

													<p className="text-meteorite font-medium text-sm">
														{workItem.name}
													</p>
												</div>
											</div>

											<AccordionItem value="item-1">
												<AccordionTrigger className="py-2">
													<p className="font-medium" />
												</AccordionTrigger>
												<AccordionContent className="space-y-5 pt-4">
													<div className="flex justify-between">
														<div className="space-y-1">
															<p className="text-sm text-soft-gray">Status</p>
															<p className="text-sm font-medium">
																{workItem.status}
															</p>
														</div>
														<div className="space-y-1">
															<p className="text-sm text-soft-gray">Update</p>
															<p className="text-sm font-medium">
																{formatDate(workItem.updated_at as Date, {
																	dateStyle: "medium",
																})}
															</p>
														</div>
														{activity.status !== "Selesai" &&
															(userRole === "inisiator_eksekutor" ||
																userRole === "eksekutor") && (
																<div className="space-y-1">
																	<CustomButton
																		variant={"outline_ui"}
																		type="button"
																		text="+ Lampiran"
																		onClick={() => {
																			setWorkItemID(workItem.app_id);
																			setWorkItemName(workItem.name);
																			setWorkItemAttachment(undefined);
																			setOpenWorkAttachment(true);
																		}}
																		className="bg-blue-light w-fit border border-blue-process"
																	/>
																</div>
															)}
													</div>
													{workItem.attachments &&
														workItem?.attachments?.length > 0 && (
															<div className="space-y-3">
																{workItem.attachments.map((attachment) => (
																	<div key={attachment.app_id}>
																		<a
																			target="_blank"
																			href={`/private/activity-work-attachment/${attachment.name}`}
																			rel="noreferrer"
																		>
																			<CustomFilePreview>
																				<div>
																					<p className="text-sm text-meteorite">
																						{attachment.name}
																					</p>
																				</div>
																			</CustomFilePreview>
																		</a>
																	</div>
																))}
															</div>
														)}
													{activity.status !== "Selesai" &&
														(userRole === "inisiator_eksekutor" ||
															userRole === "eksekutor") && (
															<CustomButton
																variant={"primary_ui"}
																type="button"
																text="Hapus Pekerjaan"
																onClick={() => {
																	setWorkItemName(workItem.name);
																	setWorkItemID(workItem.app_id);
																	setOpenWorkItemRemoveConfirmation(true);
																}}
																className="bg-warm-red-hover w-fit hover:bg-warm-red-hover"
															/>
														)}
												</AccordionContent>
											</AccordionItem>
										</Accordion>
									</div>
								))}

								{userRole !== "approver" &&
									activity.work_lists.length > 0 &&
									activity.status !== "Selesai" && (
										<CustomButton
											text="Selesaikan Kegiatan"
											variant={"primary_ui"}
											onClick={() => setOpenFinishConfirmation(true)}
											className="bg-dallas-green text-white hover:bg-dallas-green"
										/>
									)}

								{/*  ==================== WORK ITEM ATTACHMENT DIALOG ====================  */}
								<Dialog
									open={openWorkAttachment}
									onOpenChange={setOpenWorkAttachment}
								>
									<DialogContent className="w-[400px] rounded-2xl border-none px-4 sm:max-w-[400px] [&>button]:hidden">
										<DialogHeader>
											<DialogTitle className="font-medium">
												Pekerjaan
											</DialogTitle>
											<DialogDescription hidden />
										</DialogHeader>
										<div className="space-y-8">
											<p>{workItemName}</p>
											<CustomUploader
												text="Dokumen Pekerjaan"
												info="Ukuran file maksimal 10MB, file yang dapat diupload, JPG/PNG"
												accept="image/jpeg,image/png"
												onChange={(e) => {
													const file = e.target?.files?.[0];
													const maximumSize = 10485760; // 10MB
													if (file && file.size > maximumSize) {
														e.target.value = "";
														return;
													}
													setWorkItemAttachment(file);
												}}
												data={workItemAttachment}
											/>
											<CustomButton
												text="Simpan"
												variant="primary_ui"
												onClick={() =>
													addWorkItemAttachment(
														workItemID as string,
														workItemAttachment as File,
													)
												}
												className="bg-dallas-green-hover text-white-mist hover:bg-dallas-green-hover"
											/>
										</div>
									</DialogContent>
								</Dialog>

								{/*  ==================== WORK ITEM REMOVE CONFIRMATION DIALOG ====================  */}
								<Dialog
									open={openWorkItemRemoveConfirmation}
									onOpenChange={setOpenWorkItemRemoveConfirmation}
								>
									<DialogContent className="w-[400px] rounded-2xl border-none px-4 sm:max-w-[400px] [&>button]:hidden">
										<DialogHeader hidden>
											<DialogTitle hidden />
											<DialogDescription hidden />
										</DialogHeader>
										<div className="space-y-8">
											<div className="flex flex-col items-center justify-center">
												<img
													src="/warning-dialog.svg"
													alt="Warning Confirmation Icon"
												/>
												<div className="space-y-3">
													<p className="text-center font-medium text-meteorite">
														Hapus Pekerjaan
													</p>
													<p className="text-center text-sm text-meteorite">
														Apakah Anda yakin untuk menghapus pekerjaan{" "}
														<span className="font-bold">{workItemName}</span>?
													</p>
												</div>
											</div>

											<div className="flex w-full gap-2">
												<CustomButton
													text="Ya, Hapus"
													variant="primary_ui"
													className="bg-mist-grey text-soft-gray hover:bg-mist-grey"
													onClick={() => removeWorkItem(workItemID as string)}
												/>
												<CustomButton
													text="Tidak"
													variant="primary_ui"
													onClick={() =>
														setOpenWorkItemRemoveConfirmation(false)
													}
													className="bg-dallas-green-hover text-white-mist hover:bg-dallas-green-hover"
												/>
											</div>
										</div>
									</DialogContent>
								</Dialog>

								{/*  ==================== FINISH ACTIVITY CONFIRMATION DIALOG ====================  */}
								<Dialog
									open={openFinishConfirmation}
									onOpenChange={setOpenFinishConfirmation}
								>
									<DialogContent className="w-[400px] rounded-2xl border-none px-4 sm:max-w-[400px] [&>button]:hidden">
										<DialogHeader hidden>
											<DialogTitle hidden />
											<DialogDescription hidden />
										</DialogHeader>
										<form onSubmit={finishActivity} id="finish-activity">
											<div className="space-y-8">
												<div className="flex flex-col items-center justify-center">
													<img
														src="/warning-dialog.svg"
														alt="Warning Confirmation Icon"
													/>
													<div className="space-y-3">
														<p className="text-center font-medium text-meteorite">
															Selesaikan Kegiatan
														</p>
														<p className="text-center text-sm text-meteorite">
															Kemajuan pekerjaan pada kegiatan ini{" "}
															<span className="font-bold">
																{(
																	(activity.work_list_done /
																		activity.work_list_total) *
																	100
																).toFixed(0)}
															</span>
															%. Apakah Anda yakin ingin menyelesaikan kegiatan
															ini ?
														</p>
													</div>
												</div>

												<div className="flex w-full gap-2">
													<CustomButton
														text="Tidak"
														variant="primary_ui"
														disabled={processing}
														type="button"
														className="bg-mist-grey text-soft-gray hover:bg-mist-grey"
														onClick={() => {
															setOpenActivityReportConfirmation(false);
															setOpenPaymentConfirmation(false);
															setOpenFinishConfirmation(false);
														}}
													/>
													<CustomButton
														text="Ya, Selesaikan"
														variant="primary_ui"
														type="submit"
														disabled={processing}
														form="finish-activity"
														className="bg-dallas-green-hover text-white-mist hover:bg-dallas-green-hover"
													/>
												</div>
											</div>
										</form>
									</DialogContent>
								</Dialog>
							</CustomCard>
						</div>
					)}

					{tab === "pembayaran" && (
						<CustomCard className="space-y-4">
							<FormSection name="Term Pembayaran" className="px-0" />

							{activity.paymentTerms.length === 0 && (
								<p className="text-center py-4 text-soft-gray">
									Tidak ada Term Pembayaran
								</p>
							)}

							<div className="grid grid-cols-2 gap-x-[25px]">
								{activity.paymentTerms?.map((paymentTerm) => (
									<CustomCard key={paymentTerm.app_id}>
										<div
											key={paymentTerm.app_id}
											className="flex flex-col gap-6"
										>
											<div className="flex justify-between">
												<p className="my-auto font-bold">{paymentTerm.name}</p>
												<CustomTag
													classNames={`py-2 px-[15px] ${getPaymentStatusTag(
														paymentTerm.status,
													)}`}
												>
													<p className="text-sm">{paymentTerm.status}</p>
												</CustomTag>
											</div>
											<div className="grid grid-cols-3">
												<div>
													<p className="text-sm text-soft-gray">Jumlah</p>
													<p className="font-medium text-meteorite">
														{formatCurrency(Number(paymentTerm.amount))}
													</p>
												</div>
												<div>
													<p className="text-sm text-soft-gray">Jatuh Tempo</p>
													<p className="font-medium text-meteorite">
														{formatDate(paymentTerm.due_date, {
															dateStyle: "medium",
														})}
													</p>
												</div>
												<div>
													<p className="text-sm text-soft-gray">Pelunasan</p>
													<p className="font-medium text-meteorite">
														{paymentTerm.payment_date === null
															? "-"
															: formatDate(paymentTerm.payment_date, {
																	dateStyle: "medium",
																})}
													</p>
												</div>
											</div>
											{paymentTerm.status === "Belum Lunas" &&
												userRole === "approver" && (
													<div>
														<div className="w-fit">
															<CustomButton
																text="Konfirmasi Pembayaran"
																variant={"outline_ui"}
																onClick={() => {
																	setPaymentDetail(paymentTerm);
																	setPaymentData(
																		"app_id",
																		paymentTerm?.app_id as string,
																	);
																	setOpenConfirmation(true);
																}}
																className="text-blue-process"
															/>
														</div>
														<Dialog
															open={openConfirmation}
															onOpenChange={setOpenConfirmation}
														>
															<DialogContent className="w-[400px] rounded-2xl border-none p-8 sm:max-w-[400px] [&>button]:hidden">
																<DialogHeader>
																	<DialogTitle className="font-inter font-medium">
																		Konfirmasi Pembayaran
																	</DialogTitle>
																	<DialogDescription hidden />
																</DialogHeader>
																<div className="space-y-8">
																	<div className="space-y-4">
																		<p className="font-quicksand font-bold">
																			{paymentDetail?.name}
																		</p>

																		<div className="space-y-8">
																			<div>
																				<p className="text-soft-gray">
																					Jumlah yang harus dibayarkan
																				</p>
																				<p className="font-medium text-meteorite">
																					{formatCurrency(
																						paymentDetail?.amount as number,
																					)}
																				</p>
																			</div>
																			<div className="grid grid-cols-2">
																				<div>
																					<p className="text-soft-gray">
																						Sisa Pembayaran
																					</p>
																					<p className="font-medium text-meteorite">
																						{formatCurrency(
																							activity.remaining_payment,
																						)}
																					</p>
																				</div>
																				<div>
																					<p className="text-soft-gray">
																						Jatuh Tempo
																					</p>
																					<p className="font-medium text-meteorite">
																						{formatDate(paymentTerm.due_date, {
																							dateStyle: "medium",
																						})}
																					</p>
																				</div>
																			</div>
																		</div>

																		<form
																			className="space-y-8"
																			id="payment-form"
																			onSubmit={updatePaymentTerm}
																		>
																			<CustomCurrencyInput
																				labelID="paid-amount"
																				inputID="paid-amount"
																				labelName="Nominal"
																				onValueChange={(e) =>
																					setPaymentData("nominal", e as string)
																				}
																			/>
																			<CustomUploader
																				text="Unggah Bukti Pembayaran"
																				info="Ukuran file maksimal 10MB, file yang dapat diupload, PDF/DOC"
																				onChange={(e) => {
																					const file = e.target?.files?.[0];
																					const maximumSize = 5242880; // 5MB
																					if (file && file.size > maximumSize) {
																						e.target.value = "";
																						return;
																					}
																					setPaymentData(
																						"proof_of_payment",
																						file,
																					);
																				}}
																				data={paymentData.proof_of_payment}
																				accept="image/jpeg,image/png"
																			/>

																			<div className="flex w-full gap-2">
																				<CustomButton
																					text="Batal"
																					variant="primary_ui"
																					type="button"
																					onClick={() => {
																						setOpenConfirmation(false);
																						resetPaymentData();
																					}}
																					className="bg-mist-grey text-soft-gray hover:bg-mist-grey"
																				/>
																				<CustomButton
																					text="Ya, Simpan"
																					variant="primary_ui"
																					type="submit"
																					form="payment-form"
																					className="bg-dallas-green-hover hover:bg-dallas-green-hover"
																				/>
																			</div>
																		</form>
																	</div>
																</div>
															</DialogContent>
														</Dialog>
													</div>
												)}
											{paymentTerm.status === "Lunas" && (
												<a
													target="_blank"
													href={`/private/payment-term/${paymentTerm.proof_of_payment}`}
													rel="noreferrer"
												>
													<CustomFilePreview>
														<div>
															<p className="text-sm text-soft-gray">
																Bukti Bayar
															</p>
															<p className="text-sm font-medium text-meteorite">
																{paymentTerm.proof_of_payment}
															</p>
														</div>
													</CustomFilePreview>
												</a>
											)}
										</div>
									</CustomCard>
								))}
							</div>
						</CustomCard>
					)}

					<CustomTabGroup
						tabs={[
							{
								id: "detil",
								value: "detil",
								name: "Detil",
							},
							{
								id: "pelaksanaan",
								value: "pelaksanaan",
								name: "Pelaksanaan",
							},
							{
								id: "pembayaran",
								value: "pembayaran",
								name: "Pembayaran",
							},
						]}
						defaultValue={tab as string}
						onValueChange={(e) => setTab(e)}
						className="bottom-2 w-1/3"
					/>
				</div>
			</DesktopLayout>
		</div>
	);
}
