import CustomBreadcrumbDesktop from "@/components/custom-breadcrumb-desktop";
import CustomButton from "@/components/custom-button";
import CustomCard from "@/components/custom-card";
import CustomFilePreview from "@/components/custom-file-preview";
import CustomLabelInput from "@/components/custom-label-input";
import CustomTag from "@/components/custom-tag";
import FormSection from "@/components/form-section";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import DesktopLayout from "@/layouts/desktop-layout";
import MobileLayout from "@/layouts/mobile-layout";
import { formatDate, getRatingText, getTagColorByRating } from "@/lib/utils";
import type { SharedInterface } from "@/types";
import { Form, router, usePage } from "@inertiajs/react";
import { useState } from "react";
import { toast } from "sonner";

export default function ActorPartnerDetail() {
	const { partner, auth } = usePage<SharedInterface>().props;
	const user_role = auth.user.roles[0].name;
	const [openPICForm, setOpenPICForm] = useState(false);
	const [picContact, setPicContact] = useState("");
	const [openDeleteConfirmation, setOpenDeleteConfirmation] = useState(false);
	const [picID, setPicID] = useState("");
	const [picName, setPicName] = useState("");

	const deleteUser = (id: string) => {
		router.put(
			`/pic/${id}/${partner.app_id}`,
			{},
			{
				preserveScroll: false,
				onSuccess: () => {
					toast.success("Mitra PIC berhasil dihapus", {
						position: "top-center",
					});
					setOpenDeleteConfirmation(false);
				},
				onError: (e) => {
					toast.error(e.message, {
						position: "top-center",
					});
					setOpenDeleteConfirmation(false);
				},
			},
		);
	};
	return (
		<div>
			<MobileLayout>
				<div className="absolute inset-x-0 top-20 z-20 flex items-center justify-center lg:hidden">
					<div className="flex flex-col gap-10">
						<div>
							<img
								src="/sikerma-logo-colorful.svg"
								alt="Sikerma Logo"
								className="w-32"
							/>
						</div>
						<div>Dashboard</div>
					</div>
				</div>
			</MobileLayout>
			<DesktopLayout>
				<div className="flex flex-col gap-8 px-[180px] pt-10 pb-32">
					<div className="w-[750px]">
						<CustomBreadcrumbDesktop
							text="Daftar Mitra"
							className="text-blue-process"
							href="/user?tab=mitra"
						/>
						<div className="flex gap-2">
							<p className="font-quicksand text-2xl font-bold text-blue-ui-dark text-justify hyphens-auto break-words">
								{partner.name}
							</p>
							{partner.is_verified && (
								<img
									src="/verified.svg"
									alt="Verified icon"
									width="24px"
									height="24px"
								/>
							)}
							{!partner.is_verified && (
								<img
									src="/not_verified.svg"
									alt="Verified icon"
									width="24px"
									height="24px"
								/>
							)}
						</div>
					</div>

					<div className="space-y-8">
						<div className="flex gap-20">
							<div className="my-auto text-sm">
								<p className="text-soft-gray">ID Mitra:</p>
								<p className="font-semibold">{partner.code}</p>
							</div>
							<div className="my-auto text-sm">
								<p className="text-soft-gray">Jenis:</p>
								<p className="font-semibold">{partner.category}</p>
							</div>
						</div>

						<div className="flex gap-4">
							<CustomCard className="w-[20%]">
								<div className="flex items-center justify-center">
									{partner.logo ? (
										<img
											src={partner.logo}
											alt="Partner Logo"
											className="h-[70px] w-[70px] "
										/>
									) : (
										<img
											src="/sikerma-head-logo.svg"
											alt="Sikerma Head Logo"
											className="h-[70px] w-[70px]"
										/>
									)}
								</div>
							</CustomCard>
							<CustomCard className="w-[70%]">
								<div className="rounded-[15px] bg-blue-light px-[15px] py-2.5">
									<p className="text-sm text-soft-gray">Alamat:</p>
									<p>{partner.address}</p>
								</div>
							</CustomCard>
							<CustomCard className="w-full">
								<div className="rounded-[15px] bg-blue-light px-[15px] py-2.5">
									<div className="flex justify-between">
										<div className="flex gap-6">
											<div>
												<p className="text-sm text-soft-gray">Kegiatan</p>
												<p>{partner.total_activity}</p>
											</div>
											<div>
												<p className="text-sm text-soft-gray">Berlangsung</p>
												<p>{partner.ongoing_activity}</p>
											</div>
											<div>
												<p className="text-sm text-soft-gray">Selesai</p>
												<p>{partner.completed_activity}</p>
											</div>
										</div>
										<div className="my-auto">
											<CustomTag
												classNames={`uppercase grid grid-cols-2 pr-[10px] ${getTagColorByRating(
													partner.rating,
												)}`}
											>
												<div>
													<p className="text-xs font-semibold">
														{getRatingText(partner.rating)}
													</p>
												</div>
												<div className="flex gap-1 justify-end">
													{partner.rating !== null && (
														<img
															src="/white-star.svg"
															alt="White Star Icon"
															className="h-4 w-4"
														/>
													)}

													<p className="text-xs font-semibold">
														{partner.rating}
													</p>
												</div>
											</CustomTag>
										</div>
									</div>
								</div>
							</CustomCard>
						</div>
						<CustomCard className="space-y-5">
							<FormSection name="PIC Mitra" useAnotherElement className="px-0">
								<div>
									<CustomButton
										text="Tambah PIC"
										variant={"outline_ui"}
										className="border border-blue-ui bg-blue-light cursor-pointer"
										onClick={() => setOpenPICForm(true)}
										disabled={user_role === "supervisor"}
									/>
								</div>
							</FormSection>
							<div className="grid grid-cols-2 gap-2.5">
								{partner.pic?.map((pic) => (
									<CustomCard className="w-full relative" key={pic.app_id}>
										<div className="absolute right-6">
											<button
												type="button"
												disabled={user_role === "supervisor"}
												onClick={() => {
													setPicID(pic.app_id);
													setPicName(pic.name);
													setOpenDeleteConfirmation(true);
												}}
											>
												<img
													src="/trash.svg"
													alt="Trash Icon"
													width="20"
													height="20"
													className="cursor-pointer"
												/>
											</button>
										</div>
										<div className="space-y-4">
											<div>
												<p className="text-sm text-soft-gray">Mitra PIC</p>
												<p className="text-sm font-medium">{pic.name}</p>
											</div>
											<div>
												<p className="text-sm text-soft-gray">Email</p>
												<p className="text-sm font-medium">{pic.email}</p>
											</div>
											<div className="grid grid-cols-2">
												<div>
													<p className="text-sm text-soft-gray">Kontak PIC</p>
													<p className="text-sm font-medium">
														{pic.phone_number}
													</p>
												</div>
												<div>
													<p className="text-sm text-soft-gray">Jabatan</p>
													<p className="text-sm font-medium">
														{pic.occupation}
													</p>
												</div>
											</div>
										</div>
									</CustomCard>
								))}

								<Dialog
									open={openDeleteConfirmation}
									onOpenChange={setOpenDeleteConfirmation}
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
														Hapus PIC Mitra
													</p>
													<p className="text-center text-sm text-meteorite">
														Apakah Anda yakin untuk menghapus PIC yang bernama{" "}
														{picName}?
													</p>
												</div>
											</div>

											<div className="flex w-full gap-2">
												<CustomButton
													text="Ya, Hapus"
													variant="primary_ui"
													className="bg-mist-grey text-soft-gray hover:bg-mist-grey cursor-pointer"
													onClick={() => deleteUser(picID)}
												/>
												<CustomButton
													text="Tidak"
													variant="primary_ui"
													onClick={() => setOpenDeleteConfirmation(false)}
													className="bg-dallas-green-hover text-white-mist hover:bg-dallas-green-hover cursor-pointer"
												/>
											</div>
										</div>
									</DialogContent>
								</Dialog>
							</div>
						</CustomCard>
						<CustomCard className="space-y-5">
							<FormSection name="Data & Kelengkapan Dokumen" className="px-0" />
							<div className="grid grid-cols-2 gap-2.5">
								{partner.metadata === null && (
									<p className=" text-soft-gray">
										Data & Kelengkapan Dokumen belum lengkap
									</p>
								)}

								{partner.category === "Individu" && partner.metadata && (
									<>
										<CustomCard className="w-full h-full">
											<div className="space-y-4">
												<div>
													<p className="text-sm text-soft-gray">Nomor NIK</p>
													<p className="text-sm font-medium">
														{partner.metadata?.nik}
													</p>
												</div>
												<div>
													<p className="text-sm text-soft-gray">
														Dasar Bertindak
													</p>
													<p className="text-sm font-medium">
														{partner.metadata?.dasar_bertindak}
													</p>
												</div>
											</div>
										</CustomCard>
										<CustomCard className="w-full h-full">
											<div className="space-y-2">
												<p className="text-sm text-soft-gray">Lampiran</p>
												{partner.attachments?.length === 0 && (
													<p className="text-sm">Tidak ada lampiran</p>
												)}
												{partner.attachments &&
													partner.attachments?.length > 0 &&
													partner.attachments.map((attachment) => {
														return (
															<a
																target="_blank"
																href={`/private/partner-document/${attachment.name}`}
																rel="noreferrer"
																key={attachment.app_id}
															>
																<CustomFilePreview>
																	<div>
																		<p className="text-sm text-soft-gray">
																			Lampiran
																		</p>
																		<p className="text-meteorite text-sm">
																			{attachment.name}
																		</p>
																	</div>
																</CustomFilePreview>
															</a>
														);
													})}
											</div>
										</CustomCard>
									</>
								)}

								{partner.category === "PT (Perseroan Terbatas)" &&
									partner.metadata && (
										<>
											<CustomCard className="w-full h-full">
												<div className="space-y-4">
													<div>
														<p className="text-sm text-soft-gray">
															Nama Direktur/Pejabat yang sah mewakili
														</p>
														<p className="text-sm font-medium">
															{partner.metadata?.nama_direktur_atau_pejabat}
														</p>
													</div>
													<div>
														<p className="text-sm text-soft-gray">
															Dasar kewenangan bertindak
														</p>
														<p className="text-sm font-medium">
															{partner.metadata?.dasar_kewenangan_bertindak}
														</p>
													</div>
													<div>
														<p className="text-sm text-soft-gray">
															Nama Notaris - Akta
														</p>
														<p className="text-sm font-medium">
															{partner.metadata?.nama_notaris_akta_pendirian}
														</p>
													</div>
													<div>
														<p className="text-sm text-soft-gray">Kedudukan</p>
														<p className="text-sm font-medium">
															{partner.metadata?.kedudukan_pendirian}
														</p>
													</div>
													<div>
														<p className="text-sm text-soft-gray">Nomor Akta</p>
														<p className="text-sm font-medium">
															{partner.metadata?.nomor_akta_pendirian}
														</p>
													</div>
													<div>
														<p className="text-sm text-soft-gray">
															Tanggal Akta
														</p>
														<p className="text-sm font-medium">
															{formatDate(
																new Date(
																	partner.metadata
																		?.tanggal_akta_pendirian as string,
																),
																{
																	dateStyle: "medium",
																},
															)}
														</p>
													</div>
													<div>
														<p className="text-sm text-soft-gray">
															Nomor SK AHU
														</p>
														<p className="text-sm font-medium">
															{partner.metadata?.nomor_sk_ahu}
														</p>
													</div>
													<div>
														<p className="text-sm text-soft-gray">
															Tanggal SK AHU
														</p>
														<p className="text-sm font-medium">
															{formatDate(
																new Date(
																	partner.metadata?.tanggal_sk_ahu as string,
																),
																{
																	dateStyle: "medium",
																},
															)}
														</p>
													</div>
													<div>
														<p className="text-sm text-soft-gray">
															Nama Notaris - Akta
														</p>
														<p className="text-sm font-medium">
															{partner.metadata?.nama_notaris_akta_pendirian}
														</p>
													</div>
													<div>
														<p className="text-sm text-soft-gray">Kedudukan</p>
														<p className="text-sm font-medium">
															{partner.metadata?.kedudukan_perubahan}
														</p>
													</div>
												</div>
											</CustomCard>
											<CustomCard className="w-full h-full">
												<div className="space-y-4">
													<div>
														<p className="text-sm text-soft-gray">Kedudukan</p>
														<p className="text-sm font-medium">
															{partner.metadata?.kedudukan_pendirian}
														</p>
													</div>
													<div>
														<p className="text-sm text-soft-gray">Nomor Akta</p>
														<p className="text-sm font-medium">
															{partner.metadata?.nomor_akta_perubahan}
														</p>
													</div>
													<div>
														<p className="text-sm text-soft-gray">
															Tanggal Akta
														</p>
														<p className="text-sm font-medium">
															{formatDate(
																new Date(
																	partner.metadata
																		?.tanggal_akta_perubahan as string,
																),
																{
																	dateStyle: "medium",
																},
															)}
														</p>
													</div>
													<div>
														<p className="text-sm text-soft-gray">
															Nomor SK AHU
														</p>
														<p className="text-sm font-medium">
															{partner.metadata?.nomor_sk_ahu_pengesahan}
														</p>
													</div>
													<div>
														<p className="text-sm text-soft-gray">
															Tanggal SK AHU
														</p>
														<p className="text-sm font-medium">
															{formatDate(
																new Date(
																	partner.metadata
																		?.tanggal_sk_ahu_pengesahan as string,
																),
																{
																	dateStyle: "medium",
																},
															)}
														</p>
													</div>
													<div>
														<p className="text-sm text-soft-gray">
															Pejabat bertindak untuk & atas nama PT
														</p>
														<p className="text-sm font-medium">
															{partner.metadata?.pejabat_bertindak}
														</p>
													</div>
													<div>
														<p className="text-sm text-soft-gray">Lampiran</p>
														{partner.attachments?.length === 0 && (
															<p className="text-sm">Tidak ada lampiran</p>
														)}
														{partner.attachments &&
															partner.attachments?.length > 0 &&
															partner.attachments.map((attachment) => {
																return (
																	<a
																		target="_blank"
																		href={`/private/partner-document/${attachment.name}`}
																		rel="noreferrer"
																		key={attachment.app_id}
																	>
																		<CustomFilePreview>
																			<div>
																				<p className="text-sm text-soft-gray">
																					Lampiran
																				</p>
																				<p className="text-meteorite text-sm">
																					{attachment.name}
																				</p>
																			</div>
																		</CustomFilePreview>
																	</a>
																);
															})}
													</div>
												</div>
											</CustomCard>
										</>
									)}

								{partner.category === "Universitas/Perguruan Tinggi" &&
									partner.metadata && (
										<>
											<CustomCard className="w-full h-full">
												<div className="space-y-4">
													<div>
														<p className="text-sm text-soft-gray">
															Nama Pejabat (Rektor/Dekan/Direktur Unit)
														</p>
														<p className="text-sm font-medium">
															{partner.metadata?.nama_pejabat}
														</p>
													</div>
													<div>
														<p className="text-sm text-soft-gray">
															Dasar Kewenangan Bertindak
														</p>
														<p className="text-sm font-medium">
															{partner.metadata?.dasar_kewenangan_bertindak}
														</p>
													</div>
													<div>
														<p className="text-sm text-soft-gray">
															Dasar Hukum Pendirian PTN/PTS
														</p>
														<p className="text-sm font-medium">
															{partner.metadata?.dasar_hukum_pendirian}
														</p>
													</div>
												</div>
											</CustomCard>
											<CustomCard className="w-full h-full">
												<div className="space-y-2">
													<p className="text-sm text-soft-gray">Lampiran</p>
													{partner.attachments?.length === 0 && (
														<p className="text-sm">Tidak ada lampiran</p>
													)}
													{partner.attachments &&
														partner.attachments?.length > 0 &&
														partner.attachments.map((attachment) => {
															return (
																<a
																	target="_blank"
																	href={`/private/partner-document/${attachment.name}`}
																	rel="noreferrer"
																	key={attachment.app_id}
																>
																	<CustomFilePreview>
																		<div>
																			<p className="text-sm text-soft-gray">
																				Lampiran
																			</p>
																			<p className="text-meteorite text-sm">
																				{attachment.name}
																			</p>
																		</div>
																	</CustomFilePreview>
																</a>
															);
														})}
												</div>
											</CustomCard>
										</>
									)}

								{partner.category === "Kementerian/Lembaga Pemerintah" &&
									partner.metadata && (
										<>
											<CustomCard className="w-full h-full">
												<div className="space-y-4">
													<div>
														<p className="text-sm text-soft-gray">
															Nama Pejabat Penandatangan
														</p>
														<p className="text-sm font-medium">
															{partner.metadata?.nama_pejabat_penandatangan}
														</p>
													</div>
													<div>
														<p className="text-sm text-soft-gray">
															Dasar Kewenangan Bertindak
														</p>
														<p className="text-sm font-medium">
															{partner.metadata?.dasar_kewenangan_bertindak}
														</p>
													</div>
													<div>
														<p className="text-sm text-soft-gray">
															Dasar Pembentukan K/L
														</p>
														<p className="text-sm font-medium">
															{partner.metadata?.dasar_pembentukan_kl}
														</p>
													</div>
												</div>
											</CustomCard>
											<CustomCard className="w-full h-full">
												<div className="space-y-2">
													<p className="text-sm text-soft-gray">Lampiran</p>
													{partner.attachments?.length === 0 && (
														<p className="text-sm">Tidak ada lampiran</p>
													)}
													{partner.attachments &&
														partner.attachments?.length > 0 &&
														partner.attachments.map((attachment) => {
															return (
																<a
																	target="_blank"
																	href={`/private/partner-document/${attachment.name}`}
																	rel="noreferrer"
																	key={attachment.app_id}
																>
																	<CustomFilePreview>
																		<div>
																			<p className="text-sm text-soft-gray">
																				Lampiran
																			</p>
																			<p className="text-meteorite text-sm">
																				{attachment.name}
																			</p>
																		</div>
																	</CustomFilePreview>
																</a>
															);
														})}
												</div>
											</CustomCard>
										</>
									)}

								{partner.category === "Yayasan" && partner.metadata && (
									<>
										<CustomCard className="w-full h-full">
											<div className="space-y-4">
												<div>
													<p className="text-sm text-soft-gray">
														Nama Pembina/Pengurus/Pengawas yang berwenang
													</p>
													<p className="text-sm font-medium">
														{partner.metadata?.nama_pengurus_yayasan}
													</p>
												</div>
												<div>
													<p className="text-sm text-soft-gray">Nomor Akta</p>
													<p className="text-sm font-medium">
														{partner.metadata?.nomor_akta_pendirian}
													</p>
												</div>
												<div>
													<p className="text-sm text-soft-gray">Tanggal Akta</p>
													<p className="text-sm font-medium">
														{formatDate(
															new Date(
																partner.metadata
																	?.tanggal_akta_pendirian as string,
															),
															{
																dateStyle: "medium",
															},
														)}
													</p>
												</div>
												<div>
													<p className="text-sm text-soft-gray">Nomor SK AHU</p>
													<p className="text-sm font-medium">
														{partner.metadata?.nomor_sk_ahu_pengesahan}
													</p>
												</div>
												<div>
													<p className="text-sm text-soft-gray">
														Tanggal SK AHU
													</p>
													<p className="text-sm font-medium">
														{formatDate(
															new Date(
																partner.metadata
																	?.tanggal_sk_ahu_pengesahan as string,
															),
															{
																dateStyle: "medium",
															},
														)}
													</p>
												</div>
											</div>
										</CustomCard>
										<CustomCard className="w-full h-full">
											<div className="space-y-4">
												<div>
													<p className="text-sm text-soft-gray">Nomor Akta</p>
													<p className="text-sm font-medium">
														{partner.metadata?.nomor_akta_perubahan}
													</p>
												</div>
												<div>
													<p className="text-sm text-soft-gray">Tanggal Akta</p>
													<p className="text-sm font-medium">
														{formatDate(
															new Date(
																partner.metadata
																	?.tanggal_akta_perubahan as string,
															),
															{
																dateStyle: "medium",
															},
														)}
													</p>
												</div>
												<div>
													<p className="text-sm text-soft-gray">Lampiran</p>
													{partner.attachments?.length === 0 && (
														<p className="text-sm">Tidak ada lampiran</p>
													)}
													{partner.attachments &&
														partner.attachments?.length > 0 &&
														partner.attachments.map((attachment) => {
															return (
																<a
																	target="_blank"
																	href={`/private/partner-document/${attachment.name}`}
																	rel="noreferrer"
																	key={attachment.app_id}
																>
																	<CustomFilePreview>
																		<div>
																			<p className="text-sm text-soft-gray">
																				Lampiran
																			</p>
																			<p className="text-meteorite text-sm">
																				{attachment.name}
																			</p>
																		</div>
																	</CustomFilePreview>
																</a>
															);
														})}
												</div>
											</div>
										</CustomCard>
									</>
								)}

								{partner.category === "NGO/BUMN/Asing" && partner.metadata && (
									<>
										<CustomCard className="w-full h-full">
											<div className="space-y-4">
												<div>
													<p className="text-sm text-soft-gray">
														Nama Pejabat Penandatangan
													</p>
													<p className="text-sm font-medium">
														{partner.metadata?.nama_pejabat_penandatangan}
													</p>
												</div>
											</div>
										</CustomCard>
										<CustomCard className="w-full h-full">
											<div className="space-y-1">
												<p className="text-sm text-soft-gray">Lampiran</p>
												{partner.attachments?.length === 0 && (
													<p className="text-sm">Tidak ada lampiran</p>
												)}
												{partner.attachments &&
													partner.attachments?.length > 0 &&
													partner.attachments.map((attachment) => {
														return (
															<a
																target="_blank"
																href={`/private/partner-document/${attachment.name}`}
																rel="noreferrer"
																key={attachment.app_id}
															>
																<CustomFilePreview>
																	<div>
																		<p className="text-sm text-soft-gray">
																			Lampiran
																		</p>
																		<p className="text-meteorite text-sm">
																			{attachment.name}
																		</p>
																	</div>
																</CustomFilePreview>
															</a>
														);
													})}
											</div>
										</CustomCard>
									</>
								)}
							</div>
						</CustomCard>

						<CustomCard className="space-y-10">
							<FormSection name="Kegiatan" className="px-0" />

							<div className="grid grid-cols-3 gap-2">
								{partner.activity?.map((activity) => (
									<CustomCard
										key={activity.app_id}
										className="space-y-5 font-inter"
									>
										<p className="text-lg font-medium text-meteorite capitalize truncate">
											{activity.cooperation_name}
										</p>

										{activity.final_result === 0 && (
											<div className="relative w-full">
												<Progress
													value={
														activity.work_list_total !== 0
															? (activity.work_list_done /
																	activity.work_list_total) *
																100
															: 0
													}
													className="h-[23px] bg-progress-bar [&>div]:bg-blue-process"
												/>

												<span
													className={`absolute inset-1 flex items-end justify-end pr-2 text-xs font-medium ${activity.work_list_pending === 0 ? "text-white" : "text-meteorite"}`}
												>
													{activity.work_list_total !== 0
														? (
																(activity.work_list_done /
																	activity.work_list_total) *
																100
															).toFixed(0)
														: 0}
													%
												</span>
											</div>
										)}

										<div
											className={`${activity.final_result > 0 ? "block" : "hidden"}`}
										>
											<CustomTag
												classNames={`uppercase flex justify-between pr-[15px] ${getTagColorByRating(
													activity.final_result,
												)} `}
											>
												<div>
													<p className="text-xs font-semibold">
														{getRatingText(activity.final_result)}
													</p>
												</div>
												<div className="flex gap-2">
													<img
														src="/white-star.svg"
														alt="White Star Icon"
														className="h-4 w-4"
													/>
													<p className="text-xs font-semibold">
														{activity.final_result}
													</p>
													<div className="my-auto">
														<img
															src="/chevron-right-white.svg"
															alt="Chevron Right White Icon"
															className="h-3 w-3"
														/>
													</div>
												</div>
											</CustomTag>
										</div>

										<CustomCard className="space-y-3 rounded-[15px] bg-blue-light px-[15px] py-2.5 shadow-none">
											<div className="grid grid-cols-2">
												<div>
													<p className="text-sm text-soft-gray">ID kegiatan:</p>
													<p className="text-sm font-semibold">
														{activity.code}
													</p>
												</div>
												<div>
													<p className="text-sm text-soft-gray">Jenis:</p>
													<p className="text-sm font-semibold">
														{activity.contract_type}
													</p>
												</div>
											</div>
											<div className="grid grid-cols-2">
												<div>
													<p className="text-sm text-soft-gray">Mulai:</p>
													<p className="text-sm font-semibold">
														{formatDate(activity.start_date, {
															dateStyle: "medium",
														})}
													</p>
												</div>
												<div>
													<p className="text-sm text-soft-gray">Selesai:</p>
													<p className="text-sm font-semibold">
														{formatDate(activity.end_date, {
															dateStyle: "medium",
														})}
													</p>
												</div>
											</div>
										</CustomCard>
									</CustomCard>
								))}
							</div>
						</CustomCard>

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
									action={`/partner/${partner.app_id}/create-pic`}
									method="post"
									transform={(data) => ({
										...data,
										partner_id: partner.app_id,
										is_pic: true,
										phone_number: picContact,
									})}
									onSuccess={() => {
										router.reload({
											only: ["partner"],
										});
										toast.success("Mitra PIC berhasil ditambahkan", {
											position: "top-center",
										});
										setOpenPICForm(false);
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
													value={picContact}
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
														setPicContact("");
													}}
													className="cursor-pointer"
												/>
												<CustomButton
													text="Simpan"
													variant="primary_ui"
													type="submit"
													className="cursor-pointer"
												/>
											</div>
										</>
									)}
								</Form>
							</DialogContent>
						</Dialog>
					</div>
				</div>
			</DesktopLayout>
		</div>
	);
}
