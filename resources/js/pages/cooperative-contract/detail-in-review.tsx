import CustomBreadcrumbDesktop from "@/components/custom-breadcrumb-desktop";
import CustomButton from "@/components/custom-button";
import CustomCard from "@/components/custom-card";
import CustomFilePreview from "@/components/custom-file-preview";
import CustomHeader from "@/components/custom-header";
import CustomLabelInput from "@/components/custom-label-input";
import CustomTag from "@/components/custom-tag";
import CustomTextarea from "@/components/custom-textarea";
import CustomUploader from "@/components/custom-uploader";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetFooter,
	SheetHeader,
	SheetTitle,
} from "@/components/ui/sheet";
import DesktopLayout from "@/layouts/desktop-layout";
import MobileLayout from "@/layouts/mobile-layout";
import { formatDate } from "@/lib/utils";
import type { SharedInterface, UploadDraftContract } from "@/types";
import { Form, Link, router, useForm, usePage } from "@inertiajs/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { Document, Page } from "react-pdf";
import "../../../js/pdfWorker";
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@/components/ui/tooltip";

export default function CooperativeContractDetailInReview() {
	const { cooperative_contract_review, auth } =
		usePage<SharedInterface>().props;
	const document = cooperative_contract_review.documents[0];
	const [openUploadDraft, setOpenUploadDraft] = useState(false);
	const [openCreateNewDocument, setOpenCreateNewDocument] = useState(false);
	const [openCancelContract, setOpenCancelContract] = useState(false);
	const [documentPreview, setDocumentPreview] = useState<{
		id: string | undefined;
		url: string | undefined;
		file_name: string | undefined;
		version_name: string | undefined;
		created_at: string | undefined;
		notes: string | undefined;
	}>({
		id: document.app_id,
		url: document.url_preview,
		file_name: document.name,
		version_name: document.version_name,
		created_at: document.created_at,
		notes: document.notes,
	});
	const [open, setOpen] = useState(false);
	const [numPages, setNumPages] = useState<number>(0);
	const [pageNumber, setPageNumber] = useState<number>(1);
	const [openRemoveContract, setOpenRemoveContract] = useState(false);
	const [draftContractID, setDraftContractID] = useState<string | undefined>(
		undefined,
	);
	const [documentExceeded, setDocumentExceeded] = useState<boolean>(false);

	const { data, setData, post, reset, errors, processing } =
		useForm<UploadDraftContract>({
			file: undefined,
			version_name: "",
			notes: "",
		});
	const user_role = auth.user?.roles[0]?.name;

	const uploadDraftContract = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		post(`/cooperative-contract/${cooperative_contract_review.app_id}/upload`, {
			preserveScroll: false,
			onSuccess: () => {
				reset();
				setOpenCreateNewDocument(false);
				router.reload({
					only: ["cooperative_contract_review"],
				});
			},
		});
	};

	function onDocumentLoadSuccess({ numPages }: { numPages: number }): void {
		setNumPages(numPages);
	}
	const setToFinalDocument = () => {
		router.post(
			"/cooperative-contract/{id}/review",
			{
				cooperative_contract_id: cooperative_contract_review.app_id,
				document_id: documentPreview.id,
				notes: documentPreview.notes,
			},
			{
				preserveScroll: false,
			},
		);
	};

	return (
		<div>
			<MobileLayout>
				<div className="relative lg:hidden">
					<div className="absolute inset-x-0 top-10 gap-4 space-y-6 overflow-auto pb-3 font-inter">
						<CustomHeader
							name="Review Kontrak"
							href="/cooperative-contract?tab=kontrak"
						/>

						<div className="space-y-4 px-5">
							<CustomTag classNames="bg-green-light text-dallas-green">
								<div className="flex gap-2">
									<p>
										Tenggat Finalisasi:{" "}
										<span className="font-bold">
											{formatDate(
												cooperative_contract_review.finalization_deadline,
												{ dateStyle: "medium" },
											)}
										</span>
									</p>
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
											<p>batas waktu finalisasi kontrak</p>
										</TooltipContent>
									</Tooltip>
								</div>
							</CustomTag>

							<CustomCard className="space-y-4 bg-green-pale shadow-green-card">
								<div className="flex flex-wrap justify-between">
									<div>
										<p className="text-xs text-soft-gray">No. Kontrak</p>
										<p className="text-sm">
											{cooperative_contract_review.code}
										</p>
									</div>
									<div className="my-auto">
										<Link
											href={`/cooperative-contract/${cooperative_contract_review.app_id}/preview`}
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
										{cooperative_contract_review.cooperation_name}
									</p>
								</div>
								<div className="grid grid-cols-2 gap-4">
									<div>
										<p className="text-xs text-soft-gray">Inisiator</p>
										<p className="text-sm">
											{cooperative_contract_review.initiator_name}
										</p>
									</div>
									<div className="flex flex-col">
										<p className="text-xs text-soft-gray">Email</p>
										<p className="text-sm break-all overflow-hidden line-clamp-2">
											{cooperative_contract_review.initiator_email}
										</p>
									</div>
								</div>
								<div>
									<p className="text-xs text-soft-gray">Mitra</p>
									<p className="text-sm truncate">
										{cooperative_contract_review.partner_name}
									</p>
								</div>
							</CustomCard>
						</div>

						<div className="w-full space-y-5 bg-white px-5">
							<p className="font-quicksand font-bold text-meteorite">
								Dokumen Kontrak
							</p>
							<div
								className={`${user_role !== "approver" ? "flex justify-center items-center gap-2" : "flex flex-wrap gap-2"}`}
							>
								<CustomCard className="w-[31%] border border-dallas-green-hover-border bg-dallas-green-hover-lite p-[15px] shadow-none">
									<div className="flex flex-col items-center justify-center gap-2">
										<button
											type="button"
											onClick={() => setOpenUploadDraft(true)}
											className="flex flex-col items-center justify-center gap-2"
										>
											<img
												src="/upload-icon.svg"
												alt="Upload Icon"
												className="h-8 w-8"
											/>
											<p className="text-xs text-meteorite">Pilih/Unggah</p>
										</button>

										{/* ============================= REMOVE CONTRACT CONFIRMATION DIALOG ============================= */}
										<Dialog
											open={openRemoveContract}
											onOpenChange={setOpenRemoveContract}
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
															Hapus Dokumen Kontrak ini?
														</p>
													</div>
													<div className="flex gap-4">
														<CustomButton
															text="Ya, Hapus"
															className="bg-mist-grey text-soft-gray font-semibold hover:bg-mist-grey"
															variant={"primary_ui"}
															onClick={() => {
																router.post(
																	`/cooperative-contract/${cooperative_contract_review.app_id}/upload/${draftContractID}`,
																	{
																		preserveScroll: false,
																	},
																	{
																		onSuccess: () => {
																			setOpenRemoveContract(false);
																			router.reload({
																				only: ["cooperative_contract_review"],
																			});
																			setDraftContractID(undefined);
																		},
																	},
																);
															}}
														/>
														<CustomButton
															text="Tidak"
															className="bg-yellow-golden hover:bg-yellow-golden"
															variant={"primary_ui"}
															onClick={() => setOpenRemoveContract(false)}
														/>
													</div>
												</div>
											</DialogContent>
										</Dialog>
									</div>
								</CustomCard>
								<CustomCard className="w-[31%] border border-dallas-green-hover-border bg-dallas-green-hover-lite p-[15px] shadow-none">
									<div className="flex flex-col items-center justify-center gap-2">
										<a
											download
											href={`/private/draft-contract/${documentPreview.file_name}`}
											rel="noreferrer"
											className="flex flex-col items-center justify-center gap-2"
										>
											<img
												src="/download-icon.svg"
												alt="Download Icon"
												className="h-8 w-8"
											/>
											<p className="text-xs text-meteorite">Download</p>
										</a>
									</div>
								</CustomCard>
								{user_role === "approver" && (
									<CustomCard className="w-[31%] border border-dallas-green-hover-border bg-dallas-green-hover-lite p-[15px] shadow-none">
										<div className="flex flex-col items-center justify-center gap-2">
											<Dialog open={open} onOpenChange={setOpen}>
												<DialogTrigger asChild>
													<button
														type="button"
														disabled={user_role !== "approver"}
														className="flex flex-col items-center justify-center gap-2"
													>
														<img
															src="/final-icon.svg"
															alt="Final Icon"
															className="h-8 w-8"
														/>
														<p className="text-xs text-meteorite">
															Jadikan Versi Final
														</p>
													</button>
												</DialogTrigger>
												<DialogContent className="w-[350px] rounded-2xl border-none p-0 sm:max-w-[350px] [&>button]:hidden">
													<DialogHeader className="hidden">
														<DialogTitle />
														<DialogDescription />
													</DialogHeader>
													<div className="flex flex-col items-center justify-center gap-4 px-[23px] py-[17px] font-inter">
														<img
															src="/circle-check.svg"
															alt="Circle Check Icon"
														/>
														<div className="space-y-4 text-center">
															<p className="font-medium">Finalisasi Dokumen</p>
															<p className="text-sm">
																Pastikan Anda memilih versi dokumen kontrak
																final yang telah selesai ditandatangani oleh
																kedua pihak
															</p>
															<div className="text-center font-medium text-meteorite">
																<p>{documentPreview.file_name}</p>
																<p>({documentPreview.version_name})</p>
															</div>
														</div>
														<div className="flex w-full items-center justify-center gap-4 pt-4">
															<CustomButton
																text="Tidak"
																variant={"primary_ui"}
																onClick={() => setOpen(false)}
																className="bg-mist-grey text-soft-gray hover:bg-mist-grey"
															/>
															<CustomButton
																text="Ya, Finalisasi"
																variant={"primary_ui"}
																onClick={setToFinalDocument}
																className="bg-dallas-green-hover text-white hover:bg-dallas-green-hover"
															/>
														</div>
													</div>
												</DialogContent>
											</Dialog>
										</div>
									</CustomCard>
								)}
							</div>
						</div>

						<div className="overflow-x-auto">
							<div className="relative inline-block pt-2 shadow-pdf">
								<CustomTag classNames="bg-black absolute top-5 left-8 z-20 bg-light-gray w-fit py-[6px] px-[13px]">
									<p className="text-sm font-semibold">
										{documentPreview.version_name} :{" "}
										<span>{documentPreview.created_at}</span>
									</p>
								</CustomTag>
								<div className="relative">
									<div className="w-full">
										<Document
											file={documentPreview.url}
											onLoadSuccess={onDocumentLoadSuccess}
											onLoadError={(e) => console.log(e)}
										>
											<Page
												pageNumber={pageNumber}
												renderTextLayer={false}
												renderAnnotationLayer={false}
											/>
										</Document>
									</div>

									<div className="sticky bottom-4 flex justify-center gap-2 py-2">
										<button
											type="button"
											disabled={pageNumber <= 1}
											onClick={() => setPageNumber((n) => n - 1)}
											className="bg-white shadow-lg rounded-full p-2"
										>
											<ChevronLeft className="h-5 w-5" />
										</button>

										<span className="bg-white shadow-lg rounded-full px-4 py-2">
											{pageNumber} / {numPages}
										</span>

										<button
											type="button"
											disabled={pageNumber >= numPages}
											onClick={() => setPageNumber((n) => n + 1)}
											className="bg-white shadow-lg rounded-full p-2"
										>
											<ChevronRight className="h-5 w-5" />
										</button>
									</div>
								</div>
							</div>
						</div>

						{user_role === "approver" && (
							<div className="flex items-center justify-center bg-white px-2 pb-4">
								<CustomButton
									text="Batalkan Kontrak"
									className="w-[200px] bg-warm-red-hover text-white hover:bg-warm-red-hover"
									variant={"primary_ui"}
									onClick={() => setOpenCancelContract(true)}
								/>
							</div>
						)}

						{/* ======================= CANCEL CONTRACT CONFIRMATION DIALOG */}
						<Dialog
							open={openCancelContract}
							onOpenChange={setOpenCancelContract}
						>
							<DialogContent className="w-[400px] rounded-2xl border-none p-0 sm:max-w-[350px] [&>button]:hidden">
								<DialogHeader className="hidden">
									<DialogTitle />
									<DialogDescription />
								</DialogHeader>
								<div className="flex flex-col items-center justify-center gap-4 px-[23px] py-[17px] font-inter">
									<img src="/circle-cross.svg" alt="Circle Cross Icon" />
									<Form
										action={`/cooperative-contract/${cooperative_contract_review.app_id}/cancel`}
										method="post"
										className="space-y-6"
										onSuccess={() => setOpenCancelContract(false)}
										options={{
											preserveScroll: true,
										}}
									>
										{({ errors }) => (
											<div>
												<div className="space-y-8 font-inter">
													<div className=" text-center">
														<p className="font-medium">Batalkan Kontrak</p>
														<p className="text-sm">
															Membatalkan kontrak artinya proses Kerja sama
															tidak dapat dilanjutkan hingga pelaksanaan
															kegiatan. Apakah anda yakin untuk membatalkan
															kontrak?
														</p>
													</div>

													<div className=" font-medium text-meteorite">
														<CustomTextarea
															inputID="cancel-notes"
															labelID="cancel-notes"
															labelName="Alasan Pembatalan"
															name="notes"
														>
															{errors.notes && (
																<p className="text-red-500 text-xs">
																	silahkan isi
																</p>
															)}
														</CustomTextarea>
													</div>
												</div>

												<div className="flex w-full items-center justify-center gap-4 pt-4">
													<CustomButton
														text="Ya, Batalkan"
														variant={"primary_ui"}
														type="submit"
														className="bg-mist-grey text-soft-gray hover:bg-mist-grey"
													/>
													<CustomButton
														text="Tidak"
														variant={"primary_ui"}
														onClick={() => setOpenCancelContract(false)}
														className="bg-dallas-green-hover text-white hover:bg-dallas-green-hover"
													/>
												</div>
											</div>
										)}
									</Form>
								</div>
							</DialogContent>
						</Dialog>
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
							{cooperative_contract_review.cooperation_name}
						</p>
					</div>

					<div className="space-y-4">
						<CustomTag classNames="bg-green-light text-dallas-green">
							<div className="flex gap-2">
								<p>
									Tenggat Finalisasi:{" "}
									<span className="font-bold">
										{formatDate(
											cooperative_contract_review.finalization_deadline,
											{ dateStyle: "medium" },
										)}
									</span>
								</p>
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
										<p>batas waktu finalisasi kontrak</p>
									</TooltipContent>
								</Tooltip>
							</div>
						</CustomTag>
						<CustomCard className="space-y-4 bg-green-pale shadow-green-card">
							<div className="flex flex-wrap justify-between">
								<div>
									<p className="text-xs text-soft-gray">No. Kontrak</p>
									<p className="text-sm">{cooperative_contract_review.code}</p>
								</div>
								<div className="my-auto">
									<Link
										href={`/cooperative-contract/${cooperative_contract_review.app_id}/preview`}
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
									{cooperative_contract_review.cooperation_name}
								</p>
							</div>
							<div className="grid grid-cols-3">
								<div>
									<p className="text-xs text-soft-gray">Inisiator</p>
									<p className="text-sm">
										{cooperative_contract_review.initiator_name}
									</p>
								</div>
								<div>
									<p className="text-xs text-soft-gray">Email</p>
									<p className="text-sm">
										{cooperative_contract_review.initiator_email}
									</p>
								</div>
								<div>
									<p className="text-xs text-soft-gray">Mitra</p>
									<p className="text-sm truncate">
										{cooperative_contract_review.partner_name}
									</p>
								</div>
							</div>
						</CustomCard>

						<div className="w-full space-y-1 px-5 pt-14">
							<div className="flex flex-wrap gap-2 justify-end">
								<CustomCard className="w-[165px] border border-dallas-green-hover-border bg-dallas-green-hover-lite p-[15px] shadow-none">
									<div className="flex flex-col items-center justify-center gap-2">
										<button
											type="button"
											onClick={() => setOpenUploadDraft(true)}
											className="flex flex-col items-center justify-center gap-2"
										>
											<img
												src="/upload-icon.svg"
												alt="Upload Icon"
												className="h-8 w-8"
											/>
											<p className="text-xs text-meteorite">Pilih/Unggah</p>
										</button>
									</div>
								</CustomCard>
								<CustomCard className="w-[165px] border border-dallas-green-hover-border bg-dallas-green-hover-lite p-[15px] shadow-none">
									<div className="flex flex-col items-center justify-center gap-2">
										<a
											download
											href={`/private/draft-contract/${documentPreview.file_name}`}
											rel="noreferrer"
											className="flex flex-col items-center justify-center gap-2"
										>
											<img
												src="/download-icon.svg"
												alt="Download Icon"
												className="h-8 w-8"
											/>
											<p className="text-xs text-meteorite">Download</p>
										</a>
									</div>
								</CustomCard>
								{user_role === "approver" && (
									<CustomCard className="w-[165px] border border-dallas-green-hover-border bg-dallas-green-hover-lite p-[15px] shadow-none">
										<div className="flex flex-col items-center justify-center gap-2">
											<Dialog open={open} onOpenChange={setOpen}>
												<DialogTrigger asChild>
													<button
														type="button"
														disabled={user_role !== "approver"}
														className="flex flex-col items-center justify-center gap-2"
													>
														<img
															src="/final-icon.svg"
															alt="Final Icon"
															className="h-8 w-8"
														/>
														<p className="text-xs text-meteorite">
															Jadikan Versi Final
														</p>
													</button>
												</DialogTrigger>
												<DialogContent className="w-[350px] rounded-2xl border-none p-0 sm:max-w-[350px] [&>button]:hidden">
													<DialogHeader className="hidden">
														<DialogTitle />
														<DialogDescription />
													</DialogHeader>
													<div className="flex flex-col items-center justify-center gap-4 px-[23px] py-[17px] font-inter">
														<img
															src="/circle-check.svg"
															alt="Circle Check Icon"
														/>
														<div className="space-y-4 text-center">
															<p className="font-medium">Finalisasi Dokumen</p>
															<p className="text-sm">
																Pastikan Anda memilih versi dokumen kontrak
																final yang telah selesai ditandatangani oleh
																kedua pihak
															</p>
															<div className="text-center font-medium text-meteorite">
																<p>{documentPreview.file_name}</p>
																<p>({documentPreview.version_name})</p>
															</div>
														</div>
														<div className="flex w-full items-center justify-center gap-4 pt-4">
															<CustomButton
																text="Tidak"
																variant={"primary_ui"}
																onClick={() => setOpen(false)}
																className="bg-mist-grey text-soft-gray hover:bg-mist-grey"
															/>
															<CustomButton
																text="Ya, Finalisasi"
																variant={"primary_ui"}
																onClick={setToFinalDocument}
																className="bg-dallas-green-hover text-white hover:bg-dallas-green-hover"
															/>
														</div>
													</div>
												</DialogContent>
											</Dialog>
										</div>
									</CustomCard>
								)}
							</div>
							<p className="font-quicksand font-bold text-meteorite">
								Dokumen Kontrak
							</p>
						</div>

						<div className="overflow-y-auto">
							<div className="relative inline-block pt-2 w-full shadow-pdf rounded-[20px]">
								<CustomTag classNames="bg-black absolute top-5 left-8 z-20 bg-light-gray w-fit py-[6px] px-[13px]">
									<p className="text-sm font-semibold capitalize">
										{documentPreview.version_name} :{" "}
										<span>{documentPreview.created_at}</span>
									</p>
								</CustomTag>
								<div className="relative">
									<div className="w-full p-10 pdf-container">
										<Document
											file={documentPreview.url}
											onLoadSuccess={onDocumentLoadSuccess}
										>
											<Page
												pageNumber={pageNumber}
												renderTextLayer={false}
												renderAnnotationLayer={false}
											/>
										</Document>
									</div>

									<div className="sticky bottom-4 flex justify-center gap-2 py-2">
										<button
											type="button"
											disabled={pageNumber <= 1}
											onClick={() => setPageNumber((n) => n - 1)}
											className="bg-white shadow-lg rounded-full p-2"
										>
											<ChevronLeft className="h-5 w-5" />
										</button>

										<span className="bg-white shadow-lg rounded-full px-4 py-2">
											{pageNumber} / {numPages}
										</span>

										<button
											type="button"
											disabled={pageNumber >= numPages}
											onClick={() => setPageNumber((n) => n + 1)}
											className="bg-white shadow-lg rounded-full p-2"
										>
											<ChevronRight className="h-5 w-5" />
										</button>
									</div>
								</div>
							</div>
						</div>

						{user_role === "approver" && (
							<div className="flex items-center justify-center bg-white px-2 pb-4">
								<CustomButton
									text="Batalkan Kontrak"
									className="w-[200px] bg-warm-red-hover text-white hover:bg-warm-red-hover cursor-pointer"
									variant={"primary_ui"}
									onClick={() => setOpenCancelContract(true)}
								/>
							</div>
						)}
					</div>
				</div>
			</DesktopLayout>

			<Sheet onOpenChange={setOpenUploadDraft} open={openUploadDraft}>
				<SheetContent
					side="bottom"
					className="[&>button]:hidden rounded-tl-[15px] rounded-tr-[15px] overflow-auto h-[450px] max-h-[450px]"
				>
					<SheetHeader>
						<SheetTitle className="text-center">Versi Dokumen</SheetTitle>
						<SheetDescription hidden />
					</SheetHeader>
					<div className="px-4 space-y-6">
						<RadioGroup
							onValueChange={(e) => {
								setOpenUploadDraft(false);
								const selectedDocument =
									cooperative_contract_review.documents.find(
										(doc) => doc.app_id === e,
									);
								setDocumentPreview({
									id: selectedDocument?.app_id,
									url: selectedDocument?.url_preview,
									file_name: selectedDocument?.name,
									version_name: selectedDocument?.version_name,
									created_at: selectedDocument?.created_at,
									notes: selectedDocument?.notes,
								});
							}}
							defaultValue={documentPreview.id}
						>
							{cooperative_contract_review.documents.map((document, index) => (
								<Label
									key={document.app_id}
									htmlFor={document.app_id}
									className="flex gap-3 rounded-[15px] bg-white p-3 px-[23px] py-[17px] font-inter shadow-card has-[[aria-checked=true]]:border has-[[aria-checked=true]]:border-blue-ui has-[[aria-checked=true]]:bg-blue-light"
								>
									<RadioGroupItem
										id={document.app_id}
										value={document.app_id}
										hidden
										className="h-5 w-5 border rounded data-[state=checked]:border-blue-600 data-[state=checked]:bg-blue-600 data-[state=checked]:text-white"
									/>

									<div className="flex w-full flex-col gap-2">
										<div className="space-y-3">
											<div className="flex justify-between">
												<div>
													<p>{document.version_name}</p>
												</div>

												{index >= 1 && (
													<button
														type="button"
														onClick={() => {
															setDraftContractID(document.app_id);
															setOpenRemoveContract(true);
														}}
													>
														<img src="/trash.svg" alt="Trash Icon" />
													</button>
												)}
											</div>
											<div className="text-sm text-soft-gray">
												<p>{document.created_by}</p>
												<p>{document.email}</p>
											</div>
										</div>
										<CustomFilePreview>
											<div>
												<p className="text-sm text-meteorite font-medium">
													{document.name}
												</p>
											</div>
										</CustomFilePreview>
										{document.notes && (
											<div className="bg-yellow-pale rounded-[12px] p-2.5">
												<p className="text-sm text-soft-gray">Catatan:</p>
												<p className="text-sm text-meteorite">
													{document.notes}
												</p>
											</div>
										)}
									</div>
								</Label>
							))}
						</RadioGroup>
					</div>
					<SheetFooter>
						<CustomButton
							text="+ Unggah Versi Baru"
							variant={"primary_ui"}
							onClick={() => {
								reset();
								setOpenCreateNewDocument(true);
							}}
						/>
					</SheetFooter>
				</SheetContent>
			</Sheet>

			<Sheet
				open={openCreateNewDocument}
				onOpenChange={setOpenCreateNewDocument}
			>
				<SheetContent
					side="bottom"
					overlayClassName="bg-transparent"
					className="[&>button]:hidden rounded-tl-[15px] rounded-tr-[15px] h-[450px] max-h-[450px]"
				>
					<SheetHeader>
						<SheetTitle className="text-center">Upload Dokumen</SheetTitle>
						<SheetDescription hidden />
					</SheetHeader>
					<div className="grid flex-1 auto-rows-min gap-6 px-4">
						<form
							id="draft-contract-form"
							onSubmit={uploadDraftContract}
							className="space-y-6"
						>
							<CustomUploader
								text="Draft Kontrak"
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
									setData("file", file);
								}}
								data={data.file}
							>
								{errors.file && (
									<p className="text-xs text-red-500">silahkan pilih</p>
								)}
								{documentExceeded && (
									<p className="text-xs text-red-500 text-center">
										Ukuran file tidak boleh lebih dari 10MB
									</p>
								)}
							</CustomUploader>
							<div>
								<CustomLabelInput
									labelID="version-name"
									inputID="version-name"
									labelName="Versi"
									onChangeInput={(e) => setData("version_name", e.target.value)}
								>
									{errors.version_name && (
										<p className="text-red-500 text-xs">silahkan isi</p>
									)}
								</CustomLabelInput>
							</div>
							<div>
								<CustomTextarea
									labelID="notes"
									inputID="notes"
									labelName="Catatan"
									onChangeInput={(e) => setData("notes", e.target.value)}
								>
									{errors.notes && (
										<p className="text-red-500 text-xs">silahkan isi</p>
									)}
								</CustomTextarea>
							</div>
						</form>
					</div>
					<SheetFooter>
						<div className="flex gap-3">
							<div className="w-full">
								<CustomButton
									text="Batal"
									disabled={processing}
									variant={"primary_ui"}
									onClick={() => {
										reset();
										setOpenCreateNewDocument(false);
									}}
									className="bg-grey-lite text-soft-gray font-semibold hover:bg-grey-lite"
								/>
							</div>
							<div className="w-full">
								<CustomButton
									text={processing ? "Menyimpan file..." : "Simpan"}
									disabled={processing}
									type="submit"
									variant={"primary_ui"}
									form="draft-contract-form"
									className="bg-dallas-green-hover text-white-mist font-semibold hover:bg-dallas-green-hover"
								/>
							</div>
						</div>
					</SheetFooter>
				</SheetContent>
			</Sheet>
		</div>
	);
}
