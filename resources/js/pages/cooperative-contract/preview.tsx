import CustomButton from "@/components/custom-button";
import CustomCard from "@/components/custom-card";
import CustomHeader from "@/components/custom-header";
import CustomTag from "@/components/custom-tag";
import FormSection from "@/components/form-section";
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@/components/ui/tooltip";
import DesktopLayout from "@/layouts/desktop-layout";
import MobileLayout from "@/layouts/mobile-layout";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { SharedInterface } from "@/types";
import { usePage } from "@inertiajs/react";

export default function ContractPreview() {
	const { cooperative_contract_preview } = usePage<SharedInterface>().props;
	const finale_document = cooperative_contract_preview.documents.find(
		(document) => document.status === "Final",
	);
	const getBackgroundColorCard = () => {
		if (
			cooperative_contract_preview.latest_status === "Review" ||
			cooperative_contract_preview.latest_status === "Final" ||
			cooperative_contract_preview.latest_status === "Aktif"
		) {
			return "bg-green-pale shadow-green-card";
		}
		if (
			cooperative_contract_preview.latest_status === "Ditolak" ||
			cooperative_contract_preview.latest_status === "Berakhir"
		) {
			return "bg-red-pale shadow-red-card";
		}
	};

	const getTagColor = (status: string) => {
		if (status === "Review" || status === "Final" || status === "Aktif") {
			return "bg-lime-green";
		}

		if (
			status === "Ditolak" ||
			status === "Dibatalkan" ||
			status === "Berakhir"
		) {
			return "bg-warm-red";
		}
	};

	const getPathLocation = () => {
		const latestStatus = cooperative_contract_preview.latest_status;
		if (latestStatus === "Review") {
			return `/cooperative-contract/${cooperative_contract_preview.app_id}/in-review`;
		}
		if (latestStatus === "Final") {
			return `/cooperative-contract/${cooperative_contract_preview.app_id}/in-finalize`;
		}
		return "/cooperative-contract?tab=kontrak";
	};

	return (
		<div>
			<MobileLayout>
				<div className="relative z-20 flex items-center justify-center lg:hidden">
					<div className="absolute inset-x-0 top-10 gap-4 space-y-6 overflow-auto pb-3 font-inter">
						<CustomHeader name="Detil Kontrak" href={getPathLocation()} />

						<div className="space-y-[15px] px-5">
							<div className="flex justify-between">
								<div className="flex flex-col">
									<p className="text-sm text-soft-gray">No Kontrak</p>
									<p className="text-sm font-semibold">
										{cooperative_contract_preview.reference_number ?? "-"}
									</p>
								</div>
								<div
									className={
										cooperative_contract_preview.latest_status === "Aktif"
											? "block"
											: "hidden"
									}
								>
									<a
										href={finale_document?.url}
										target="_blank"
										rel="noopener noreferrer"
									>
										<CustomButton
											text="Dokumen"
											variant={"outline_ui"}
											useRightIcon
											className="border border-dallas-green-hover bg-green-pale font-semibold text-dallas-green-hover hover:bg-green-pale hover:text-dallas-green-hover"
										/>
									</a>
								</div>
							</div>

							<div className="grid grid-cols-2">
								<div>
									<p className="text-sm text-soft-gray">Dibuat:</p>
									<p className="text-sm font-semibold">
										{formatDate(cooperative_contract_preview.created_at, {
											dateStyle: "medium",
										})}
									</p>
								</div>
								<div>
									<p className="text-sm text-soft-gray">Status:</p>
									<p className="text-sm font-semibold">
										{cooperative_contract_preview.latest_status}
									</p>
								</div>
							</div>

							<CustomCard
								className={`space-y-5 font-inter ${getBackgroundColorCard()}`}
							>
								{cooperative_contract_preview.latest_status === "Aktif" && (
									<CustomTag
										classNames={`uppercase ${getTagColor(cooperative_contract_preview.latest_status)}`}
									>
										<p className="text-[13px] font-bold">
											{cooperative_contract_preview.latest_status === "Aktif" &&
												"Kontrak"}{" "}
											{cooperative_contract_preview.latest_status}
										</p>
									</CustomTag>
								)}

								<div className="space-y-4">
									<div>
										<p className="text-sm text-soft-gray">Kerja Sama</p>
										<p className="text-lg font-medium text-dallas-green-hover text-justify break-words hyphens-auto">
											{cooperative_contract_preview.cooperation_name}
										</p>
									</div>
									<div className="flex flex-wrap gap-10">
										<div>
											<p className="text-sm text-soft-gray">Area Kerja Sama</p>
											<p className="font-medium text-meteorite">
												{cooperative_contract_preview.cooperation_area}
											</p>
										</div>
										<div>
											<p className="text-sm text-soft-gray">Aktifitas</p>
											<p className="font-medium text-meteorite">
												{cooperative_contract_preview.cooperation_activity}
											</p>
										</div>
									</div>
									<div>
										<p className="text-sm text-soft-gray">Ruang Lingkup</p>
										<p className="text-meteorite text-justify hyphens-auto break-words">
											{cooperative_contract_preview.cooperation_scope}
										</p>
									</div>
								</div>
							</CustomCard>

							<div className="space-y-3">
								<FormSection name="Kontrak" className="px-0" />
								<CustomCard className="space-y-4">
									<div className="space-y-2">
										<p className="text-sm text-soft-gray">Nilai Kontrak</p>
										<p className="border-b border-blue-mist pb-2 text-lg font-medium text-blue-process">
											{formatCurrency(
												cooperative_contract_preview.cooperation_value as number,
											)}
										</p>
									</div>
									<div>
										<div className="flex gap-2">
											<p className="text-sm text-soft-gray">Periode</p>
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
										<p className="text-meteorite">
											{
												cooperative_contract_preview.cooperation_period_in_numeric
											}{" "}
											{cooperative_contract_preview.cooperation_period_in_text}
										</p>
									</div>
									<div className="grid grid-cols-2">
										<div>
											<p className="text-sm text-soft-gray">Mulai Kontrak</p>
											<p className="text-meteorite">
												{formatDate(cooperative_contract_preview.start_date, {
													dateStyle: "medium",
												})}
											</p>
										</div>
										<div>
											<p className="text-sm text-soft-gray">Selesai Kontrak</p>
											<p className="text-meteorite">
												{formatDate(cooperative_contract_preview.end_date, {
													dateStyle: "medium",
												})}
											</p>
										</div>
									</div>
									<div>
										<p className="text-sm text-soft-gray">Pendanaan</p>
										<p className="text-meteorite">
											{cooperative_contract_preview.funding_type}
										</p>
									</div>
								</CustomCard>
							</div>
							<div className="space-y-3">
								<FormSection name="Penanggung Jawab" className="px-0" />
								<CustomCard className="space-y-4">
									<div className="space-y-4">
										<p className="font-quicksand font-bold text-blue-process">
											Civitas UI
										</p>
										<div className="grid grid-cols-2 gap-10">
											<div>
												<p className="text-sm text-soft-gray">
													Yang bertandatangan
												</p>
												<p className="text-meteorite">
													{
														cooperative_contract_preview.undersigned_parties_from_university
													}
												</p>
											</div>
											<div>
												<p className="text-sm text-soft-gray">Jabatan</p>
												<p className="text-meteorite">
													{cooperative_contract_preview.university_position}
												</p>
											</div>
										</div>
									</div>
									<div className="space-y-4">
										<p className="font-quicksand font-bold text-blue-process">
											Mitra
										</p>
										<div className="grid grid-cols-2 gap-10">
											<div>
												<p className="text-sm text-soft-gray">
													Yang bertandatangan
												</p>
												<p className="text-meteorite">
													{
														cooperative_contract_preview.undersigned_parties_from_partner
													}
												</p>
											</div>
											<div>
												<p className="text-sm text-soft-gray">Jabatan</p>
												<p className="text-meteorite">
													{cooperative_contract_preview.partner_position}
												</p>
											</div>
										</div>
									</div>
									<div className="space-y-4">
										<p className="font-quicksand font-bold text-blue-process">
											Pelaksana
										</p>
										<div className="grid grid-cols-2 gap-10">
											<div>
												<p className="text-sm text-soft-gray">Pihak</p>
												<p className="text-meteorite">
													{cooperative_contract_preview.implementer ?? "-"}
												</p>
											</div>
											<div>
												<p className="text-sm text-soft-gray">PIC</p>
												<p className="text-meteorite">
													{cooperative_contract_preview.pic_implementer ?? "-"}
												</p>
											</div>
										</div>
									</div>
								</CustomCard>
								<div className="space-y-3">
									<FormSection name="Mitra" className="px-0" />
									<CustomCard className="space-y-4">
										<div className="space-y-2">
											<p className="text-sm text-soft-gray">Nama Mitra</p>
											<p className="border-b border-blue-mist pb-2 text-lg font-medium text-blue-process">
												{
													cooperative_contract_preview.partners?.[0]
														.partner_name
												}
											</p>
										</div>

										<div className="flex flex-col gap-4">
											{cooperative_contract_preview.partners?.map((pic) => (
												<div key={pic.pic_id} className="space-y-6">
													<div className="grid grid-cols-2">
														<div>
															<p className="text-sm text-soft-gray">
																Jenis Mitra
															</p>
															<p className="text-sm font-medium">
																{pic.partner_type}
															</p>
														</div>
														<div>
															<p className="text-sm text-soft-gray">Email</p>
															<p className="w-44 truncate text-sm font-medium">
																{pic.email}
															</p>
														</div>
													</div>
													<div className="grid grid-cols-2">
														<div>
															<p className="text-sm text-soft-gray">
																Mitra PIC
															</p>
															<p className="text-sm font-medium">
																{pic.pic_name}
															</p>
														</div>
														<div>
															<p className="text-sm text-soft-gray">Jabatan</p>
															<p className="w-44 truncate text-sm font-medium">
																{pic.pic_occupation}
															</p>
														</div>
													</div>
													<div>
														<p className="text-sm text-soft-gray">Kontak PIC</p>
														<p className="w-44 truncate text-sm font-medium">
															{pic.pic_phone_number}
														</p>
													</div>
												</div>
											))}
										</div>
									</CustomCard>
								</div>
								{cooperative_contract_preview.cooperation_value !== null && (
									<div className="space-y-3">
										<FormSection name="Term Pembayaran" className="px-0" />
										<CustomCard className="space-y-4">
											<div className="flex flex-col gap-4">
												{cooperative_contract_preview.payment_terms?.map(
													(payment, index) => (
														<div key={payment.app_id} className="space-y-6">
															<CustomTag classNames="bg-purple-lite text-meteorite">
																<p className="font-bold">Termin {index + 1}</p>
															</CustomTag>
															<div className="grid grid-cols-2">
																<div className="px-4">
																	<p className="text-sm text-soft-gray">
																		Jumlah
																	</p>
																	<p>{formatCurrency(payment.amount)}</p>
																</div>
																<div className="px-4">
																	<p className="text-sm text-soft-gray">
																		Jatuh Tempo
																	</p>
																	<p>
																		{formatDate(payment.due_date, {
																			dateStyle: "medium",
																		})}
																	</p>
																</div>
															</div>
														</div>
													),
												)}
											</div>
										</CustomCard>
									</div>
								)}
								<div className="flex items-center justify-center">
									<img src="/sikerma-logo-gray.svg" alt="Sikerma Logo Gray" />
								</div>
							</div>
						</div>
					</div>
				</div>
			</MobileLayout>
			<DesktopLayout>
				<div className="flex flex-col gap-5 px-[180px] pt-10 pb-20">
					<div className="flex flex-col gap-8">
						<div className="space-y-8">
							<div>
								<button
									type="button"
									onClick={() => window.history.back()}
									className="flex gap-4"
								>
									<img
										src="/chevron-left-blue.svg"
										alt="Chevron left blue"
										className="my-auto"
									/>
									<p className="text-blue-process">Review Kontrak</p>
								</button>
								<p className="font-quicksand text-2xl font-bold text-blue-ui-dark">
									Detil Kontrak
								</p>
							</div>

							<div className="space-y-6">
								<div className="grid grid-cols-2 gap-x-[15px] items-stretch">
									<div className="space-y-6 flex flex-col">
										<div className="flex flex-col">
											<p className="text-sm text-soft-gray">No Kontrak</p>
											<p className="text-sm font-semibold">
												{cooperative_contract_preview.reference_number ?? "-"}
											</p>
										</div>

										<CustomCard
											className={`space-y-5 font-inter ${getBackgroundColorCard()} flex-1`}
										>
											{cooperative_contract_preview.latest_status ===
												"Aktif" && (
												<CustomTag
													classNames={`uppercase ${getTagColor(cooperative_contract_preview.latest_status)}`}
												>
													<p className="text-[13px] font-bold">
														{cooperative_contract_preview.latest_status ===
															"Aktif" && "Kontrak"}{" "}
														{cooperative_contract_preview.latest_status}
													</p>
												</CustomTag>
											)}

											<div className="space-y-4">
												<div>
													<p className="text-sm text-soft-gray">Kerja Sama</p>
													<p className="text-lg font-medium text-dallas-green-hover text-justify break-words hyphens-auto">
														{cooperative_contract_preview.cooperation_name}
													</p>
												</div>
												<div className="flex flex-wrap gap-10">
													<div>
														<p className="text-sm text-soft-gray">
															Area Kerja Sama
														</p>
														<p className="font-medium text-meteorite">
															{cooperative_contract_preview.cooperation_area}
														</p>
													</div>
													<div>
														<p className="text-sm text-soft-gray">Aktifitas</p>
														<p className="font-medium text-meteorite">
															{
																cooperative_contract_preview.cooperation_activity
															}
														</p>
													</div>
												</div>
											</div>
										</CustomCard>
									</div>
									<div className="space-y-6 flex flex-col">
										<div className="grid grid-cols-3">
											<div>
												<p className="text-sm text-soft-gray">Dibuat:</p>
												<p className="text-sm font-semibold">
													{formatDate(cooperative_contract_preview.created_at, {
														dateStyle: "medium",
													})}
												</p>
											</div>
											<div>
												<p className="text-sm text-soft-gray">Status:</p>
												<p className="text-sm font-semibold">
													{cooperative_contract_preview.latest_status}
												</p>
											</div>
											<div
												className={
													cooperative_contract_preview.latest_status === "Aktif"
														? "block"
														: "hidden"
												}
											>
												<a
													href={finale_document?.url}
													target="_blank"
													rel="noopener noreferrer"
													className="flex justify-end"
												>
													<CustomButton
														text="Dokumen"
														variant={"outline_ui"}
														useRightIcon
														className="border border-dallas-green-hover bg-green-pale font-semibold text-dallas-green-hover hover:bg-green-pale hover:text-dallas-green-hover w-[fit] cursor-pointer"
													/>
												</a>
											</div>
										</div>

										<CustomCard
											className={`space-y-5 font-inter ${getBackgroundColorCard()} flex-1`}
										>
											<div>
												<p className="text-sm text-soft-gray">Ruang Lingkup</p>
												<p className="text-meteorite text-justify hyphens-auto break-words">
													{cooperative_contract_preview.cooperation_scope}
												</p>
											</div>
										</CustomCard>
									</div>
								</div>

								<div className="grid grid-cols-2 gap-x-[15px]">
									<CustomCard className="space-y-4">
										<FormSection name="Kontrak" className="px-0" />
										<div className="space-y-2">
											<p className="text-sm text-soft-gray">Nilai Kontrak</p>
											<p className="border-b border-blue-mist pb-2 text-lg font-medium text-blue-process">
												{formatCurrency(
													cooperative_contract_preview.cooperation_value as number,
												)}
											</p>
										</div>
										<div>
											<div className="flex gap-2">
												<p className="text-sm text-soft-gray">Periode</p>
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
											<p className="text-meteorite">
												{
													cooperative_contract_preview.cooperation_period_in_numeric
												}{" "}
												{
													cooperative_contract_preview.cooperation_period_in_text
												}
											</p>
										</div>
										<div className="grid grid-cols-2">
											<div>
												<p className="text-sm text-soft-gray">Mulai Kontrak</p>
												<p className="text-meteorite">
													{formatDate(cooperative_contract_preview.start_date, {
														dateStyle: "medium",
													})}
												</p>
											</div>
											<div>
												<p className="text-sm text-soft-gray">
													Selesai Kontrak
												</p>
												<p className="text-meteorite">
													{formatDate(cooperative_contract_preview.end_date, {
														dateStyle: "medium",
													})}
												</p>
											</div>
										</div>
										<div>
											<p className="text-sm text-soft-gray">Pendanaan</p>
											<p className="text-meteorite">
												{cooperative_contract_preview.funding_type}
											</p>
										</div>
									</CustomCard>

									<CustomCard className="space-y-4">
										<FormSection name="Penanggung Jawab" className="px-0" />
										<div className="space-y-4">
											<p className="font-quicksand font-bold text-blue-process">
												Civitas UI
											</p>
											<div className="grid grid-cols-2 gap-10">
												<div>
													<p className="text-sm text-soft-gray">
														Yang bertandatangan
													</p>
													<p className="text-meteorite">
														{
															cooperative_contract_preview.undersigned_parties_from_university
														}
													</p>
												</div>
												<div>
													<p className="text-sm text-soft-gray">Jabatan</p>
													<p className="text-meteorite">
														{cooperative_contract_preview.university_position}
													</p>
												</div>
											</div>
										</div>
										<div className="space-y-4">
											<p className="font-quicksand font-bold text-blue-process">
												Mitra
											</p>
											<div className="grid grid-cols-2 gap-10">
												<div>
													<p className="text-sm text-soft-gray">
														Yang bertandatangan
													</p>
													<p className="text-meteorite">
														{
															cooperative_contract_preview.undersigned_parties_from_partner
														}
													</p>
												</div>
												<div>
													<p className="text-sm text-soft-gray">Jabatan</p>
													<p className="text-meteorite">
														{cooperative_contract_preview.partner_position}
													</p>
												</div>
											</div>
										</div>
										<div className="space-y-4">
											<p className="font-quicksand font-bold text-blue-process">
												Pelaksana
											</p>
											<div className="grid grid-cols-2 gap-10">
												<div>
													<p className="text-sm text-soft-gray">Pihak</p>
													<p className="text-meteorite">
														{cooperative_contract_preview.implementer ?? "-"}
													</p>
												</div>
												<div>
													<p className="text-sm text-soft-gray">PIC</p>
													<p className="text-meteorite">
														{cooperative_contract_preview.pic_implementer ??
															"-"}
													</p>
												</div>
											</div>
										</div>
									</CustomCard>
								</div>

								<div className="grid grid-cols-2 gap-x-[15px]">
									<CustomCard className="space-y-4 h-[394px] max-h-[349px]">
										<FormSection name="Mitra" className="px-0" />
										<div className="space-y-2">
											<p className="text-sm text-soft-gray">Nama Mitra</p>
											<p className="border-b border-blue-mist pb-2 text-lg font-medium text-blue-process">
												{
													cooperative_contract_preview.partners?.[0]
														.partner_name
												}
											</p>
										</div>

										<div className="flex flex-col gap-4">
											{cooperative_contract_preview.partners?.map((pic) => (
												<div key={pic.pic_id} className="space-y-6">
													<div className="grid grid-cols-2">
														<div>
															<p className="text-sm text-soft-gray">
																Jenis Mitra
															</p>
															<p className="text-sm font-medium">
																{pic.partner_type}
															</p>
														</div>
														<div>
															<p className="text-sm text-soft-gray">Email</p>
															<p className="w-44 truncate text-sm font-medium">
																{pic.email}
															</p>
														</div>
													</div>
													<div className="grid grid-cols-2">
														<div>
															<p className="text-sm text-soft-gray">
																Mitra PIC
															</p>
															<p className="text-sm font-medium">
																{pic.pic_name}
															</p>
														</div>
														<div>
															<p className="text-sm text-soft-gray">Jabatan</p>
															<p className="w-44 truncate text-sm font-medium">
																{pic.pic_occupation}
															</p>
														</div>
													</div>
													<div>
														<p className="text-sm text-soft-gray">Kontak PIC</p>
														<p className="w-44 truncate text-sm font-medium">
															{pic.pic_phone_number}
														</p>
													</div>
												</div>
											))}
										</div>
									</CustomCard>

									<CustomCard className="space-y-6 h-[394px] max-h-[349px] overflow-auto">
										<FormSection name="Term Pembayaran" className="px-0" />
										<div className="flex flex-col gap-4">
											{cooperative_contract_preview.payment_terms?.map(
												(payment, index) => (
													<CustomCard
														key={payment.app_id}
														className="space-y-6"
													>
														<CustomTag classNames="bg-purple-lite text-meteorite">
															<p className="font-bold">Termin {index + 1}</p>
														</CustomTag>
														<div className="grid grid-cols-2">
															<div className="px-4">
																<p className="text-sm text-soft-gray">Jumlah</p>
																<p>{formatCurrency(payment.amount)}</p>
															</div>
															<div className="px-4">
																<p className="text-sm text-soft-gray">
																	Jatuh Tempo
																</p>
																<p>
																	{formatDate(payment.due_date, {
																		dateStyle: "medium",
																	})}
																</p>
															</div>
														</div>
													</CustomCard>
												),
											)}
										</div>
									</CustomCard>
								</div>
							</div>
						</div>
					</div>
					<div className="flex items-center justify-center">
						<img src="/sikerma-logo-gray.svg" alt="Sikerma Logo Gray" />
					</div>
				</div>
			</DesktopLayout>
		</div>
	);
}
