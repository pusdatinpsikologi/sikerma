import CustomButton from "@/components/custom-button";
import CustomDatepicker from "@/components/custom-datepicker";
import CustomFilePreview from "@/components/custom-file-preview";
import CustomLabelInput from "@/components/custom-label-input";
import CustomSelectbox from "@/components/custom-selectbox";
import CustomUploader from "@/components/custom-uploader";
import FormSection from "@/components/form-section";
import { Label } from "@/components/ui/label";
import DesktopLayout from "@/layouts/desktop-layout";
import MobileLayout from "@/layouts/mobile-layout";
import { formatDate } from "@/lib/utils";
import type { Attachment, SharedInterface, UserForm } from "@/types";
import { Form, router, useForm, usePage } from "@inertiajs/react";
import { format } from "date-fns";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { v4 as uuidv4 } from "uuid";

export default function Profile() {
	const { profile } = usePage<SharedInterface>().props;
	const fileInputRef = useRef<HTMLInputElement>(null);

	const [logo, setLogo] = useState<File | string | undefined>(
		profile.logo ?? undefined,
	);
	const [picPartnerContact, setPicPartnerContact] = useState(
		profile.phone_number === "" ? "" : profile.phone_number,
	);
	const [picNIK, setPicNIK] = useState(
		profile?.metadata?.nik === "" ? "" : profile?.metadata?.nik,
	);

	const [openAktaPendirian, setopenAktaPendirian] = useState(false);
	const [openAktaPendirianDesktop, setopenAktaPendirianDesktop] =
		useState(false);
	const [aktaPendirianDate, setaktaPendirianDate] = useState<
		Date | string | undefined
	>(
		profile?.metadata?.tanggal_akta_pendirian === ""
			? undefined
			: profile?.metadata?.tanggal_akta_pendirian,
	);

	const [openTanggalSKAHU, setTanggalSKAHU] = useState(false);
	const [openTanggalSKAHUDesktop, setTanggalSKAHUDesktop] = useState(false);
	const [SKAHUDate, setSKAHUDate] = useState<Date | string | undefined>(
		profile?.metadata?.tanggal_sk_ahu === ""
			? undefined
			: profile?.metadata?.tanggal_sk_ahu,
	);

	const [openTanggalAktaPerubahan, setOpenTanggalAktaPerubahan] =
		useState(false);
	const [openTanggalAktaPerubahanDesktop, setOpenTanggalAktaPerubahanDesktop] =
		useState(false);
	const [aktaPerubahanDate, setAktaPerubahanDate] = useState<
		Date | string | undefined
	>(
		profile?.metadata?.tanggal_akta_perubahan === ""
			? undefined
			: profile?.metadata?.tanggal_akta_perubahan,
	);

	const [openTanggalSKAHUPengesahann, setTanggalSKAHUPengesahann] =
		useState(false);
	const [
		openTanggalSKAHUPengesahannDesktop,
		setTanggalSKAHUPengesahannDesktop,
	] = useState(false);
	const [SKAHUPengesahannDate, setSKAHUPengesahannDate] = useState<
		Date | string | undefined
	>(
		profile?.metadata?.tanggal_sk_ahu_pengesahan === ""
			? undefined
			: profile?.metadata?.tanggal_sk_ahu_pengesahan,
	);

	const [attachments, setAttachments] = useState<Attachment[] | undefined>(
		profile?.attachments ?? [],
	);
	const [attachmentExceeded, setAttachmentExceeded] = useState<boolean>(false);

	const removeAttachment = (id: string) => {
		if (attachments) {
			setAttachments(attachments.filter((d) => d.app_id !== id));
		}
	};

	const handleLogout = () => {
		window.location.href = "/sso-logout";
	};

	const [open, setOpen] = useState(false);
	const [openDesktop, setOpenDesktop] = useState(false);

	const { data, setData, errors, put, processing } = useForm<UserForm>({
		app_id: profile.app_id,
		name: profile.name,
		email: profile.email,
		phone_number: profile.phone_number,
		occupation: profile.occupation,
		gender: profile.gender,
		birthdate: profile.birthdate,
		role: profile.role,
	});

	const submit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		put("/user/{id}", {
			preserveScroll: true,
			preserveState: true,
			onSuccess: () => {
				toast.success("Profile berhasil diupdate", {
					position: "top-center",
				});
			},
		});
	};

	return (
		<div>
			<MobileLayout>
				<div className="relative z-20 flex items-center justify-center lg:hidden">
					<div className="absolute inset-x-0 top-16 gap-4 space-y-6 pb-28">
						<div className="flex flex-col items-center justify-center">
							<p className="font-quicksand text-2xl font-bold text-blue-ui-dark">
								Profil
							</p>
						</div>
						{profile.partner !== null && (
							<Form
								className="space-y-4 px-4"
								action="/profile"
								method="put"
								transform={(data) => ({
									...data,
									category: profile.category,
									partner_logo: logo,
									tanggal_akta_pendirian: aktaPendirianDate,
									tanggal_sk_ahu: SKAHUDate,
									tanggal_akta_perubahan: aktaPerubahanDate,
									tanggal_sk_ahu_pengesahan: SKAHUPengesahannDate,
									attachments: attachments?.map((d) => {
										return {
											...d,
										};
									}),
								})}
								onSuccess={() => {
									router.reload({
										only: ["profile"],
									});
									toast.success("Profil berhasil disimpan", {
										position: "top-center",
									});
								}}
								options={{
									preserveScroll: true,
									preserveState: true,
								}}
							>
								{({ errors, processing }) => (
									<div className="space-y-8">
										<div className="space-y-8">
											<FormSection
												name="Data Mitra"
												className="px-0"
												useAnotherElement
											>
												{profile?.is_verified && (
													<div className="flex gap-2">
														<img src="/verified.svg" alt="Verified icon" />
														<p className="text-xs text-soft-gray my-auto">
															Terverifikasi
														</p>
													</div>
												)}
												{!profile?.is_verified && (
													<div className="flex gap-2">
														<img
															src="/not_verified.svg"
															alt="Not Verified icon"
														/>
														<p className="text-[9px] text-soft-gray my-auto">
															Belum Terverifikasi
														</p>
													</div>
												)}
											</FormSection>
											<div className="px-4 space-y-6">
												<CustomLabelInput
													labelID="partner-type"
													labelName="Jenis Mitra"
													inputID="partner-type"
													name="name"
													disabled
													className="text-soft-gray"
													defaultValue={profile?.category}
												/>

												<CustomLabelInput
													labelID="partner-name"
													labelName="Nama Mitra / Organisasi"
													inputID="partner-name"
													name="name"
													defaultValue={profile?.name}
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
													defaultValue={profile?.address}
												>
													{errors.address && (
														<p className="text-xs text-red-500">silahkan isi</p>
													)}
												</CustomLabelInput>
											</div>
										</div>

										<div className="space-y-8">
											<FormSection name="PIC" className="px-0" />
											<div className="px-4 space-y-6">
												<CustomLabelInput
													labelID="partner-pic-name"
													labelName="Nama Mitra PIC"
													inputID="partner-pic-name"
													name="pic_name"
													defaultValue={profile.pic_name}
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
													disabled
													className="text-soft-gray"
													defaultValue={profile.email}
												>
													{errors.email && (
														<p className="text-xs text-red-500">silahkan isi</p>
													)}
												</CustomLabelInput>

												<div className="flex max-w-full gap-4">
													<CustomLabelInput
														labelID="partner-pic-occupation"
														labelName="Jabatan"
														inputID="partner-pic-occupation"
														name="pic_occupation"
														className="w-full"
														defaultValue={profile?.occupation}
													>
														{errors.pic_occupation && (
															<p className="text-xs text-red-500">
																silahkan isi
															</p>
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
															className="border-t-0 border-r-0 border-b-2 border-l-0 p-0 shadow-none outline-0 focus:border-blue-sky focus:ring-0 w-full"
															value={picPartnerContact}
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
															<p className="text-xs text-red-500">
																silahkan isi
															</p>
														)}
													</div>
												</div>

												{logo === undefined ? (
													<div className="space-y-2 font-inter">
														<button
															type="button"
															onClick={() => fileInputRef?.current?.click()}
															className="flex w-full items-center justify-center gap-4 rounded-[20px] border border-dashed border-gray-lite px-4 py-5"
														>
															<img src="/upload.svg" alt="Upload Icon" />
															<p className="text-sm text-gray-lite">
																Logo Mitra (opsional)
															</p>
															<input
																type="file"
																hidden
																ref={fileInputRef}
																accept="image/jpg, image/jpeg, image/png"
																onChange={(e) => {
																	const file = e.target?.files?.[0];
																	const maximumSize = 10485760; // 10MB
																	if (file && file.size > maximumSize) {
																		e.target.value = "";
																		return;
																	}
																	setLogo(file);
																}}
																name="partner-logo"
															/>
														</button>
														<p className="text-center text-[10px] text-gray-lite italic">
															Ukuran file maksimal 1MB, file yang dapat diupload
															PNG/JPG"
														</p>
													</div>
												) : (
													<div className="flex gap-2 w-full">
														<CustomFilePreview classNames="w-full">
															<div>
																<p className="text-sm text-soft-gray">
																	Logo Mitra
																</p>
																<p className="text-meteorite">
																	{logo instanceof File ? logo.name : logo}
																</p>
															</div>
														</CustomFilePreview>

														{(profile.logo !== undefined ||
															logo !== undefined) && (
															<button
																type="button"
																onClick={() => setLogo(undefined)}
															>
																<img src="/trash.svg" alt="Trash Icon" />
															</button>
														)}
													</div>
												)}
											</div>
										</div>

										<div className="space-y-8">
											<FormSection name="Mitra" className="px-0" />

											{profile.category === "Individu" && (
												<div className="px-4 space-y-6">
													<div className="flex w-full flex-col gap-2">
														<Label
															htmlFor="nik"
															className="text-xs text-soft-gray"
														>
															Nomor NIK
														</Label>
														<input
															name="nik"
															id="nik"
															className="border-t-0 border-r-0 border-b-2 border-l-0 p-0 shadow-none outline-0 focus:border-blue-sky focus:ring-0 w-full"
															value={picNIK}
															onChange={(e) => {
																const inputValue = e.target.value.replace(
																	/[^0-9]/g,
																	"",
																);
																setPicNIK(inputValue);
															}}
															maxLength={20}
														/>
														{errors.nik && (
															<p className="text-xs text-red-500">
																{errors.nik}
															</p>
														)}
													</div>

													<CustomLabelInput
														labelID="dasar-bertindak"
														labelName="Dasar Bertindak (opsional)"
														inputID="dasar-bertindak"
														name="dasar_bertindak"
														className="w-full"
														defaultValue={profile?.metadata?.dasar_bertindak}
													>
														{errors.dasar_bertindak && (
															<p className="text-xs text-red-500">
																silahkan isi
															</p>
														)}
													</CustomLabelInput>
												</div>
											)}

											{profile.category === "PT (Perseroan Terbatas)" && (
												<div className="px-4 space-y-6">
													<CustomLabelInput
														labelID="nama-direktur-atau-pejabat"
														labelName="Nama Direktur atau Pejabat yang sah mewakili"
														inputID="nama-direktur-atau-pejabat"
														name="nama_direktur_atau_pejabat"
														className="w-full"
														defaultValue={
															profile?.metadata?.nama_direktur_atau_pejabat
														}
													>
														{errors.nama_direktur_atau_pejabat && (
															<p className="text-xs text-red-500">
																silahkan isi
															</p>
														)}
													</CustomLabelInput>
													<CustomLabelInput
														labelID="dasar-kewenangan-bertindak"
														labelName="Dasar Kewenangan Bertindak (opsional)"
														inputID="dasar-kewenangan-bertindak"
														name="dasar_kewenangan_bertindak"
														className="w-full"
														defaultValue={
															profile?.metadata?.dasar_kewenangan_bertindak
														}
													/>
													<p className="font-quicksand font-bold text-blue-process">
														Akta Pendirian PT
													</p>
													<CustomLabelInput
														labelID="nama-notaris-akta-pendirian"
														labelName="Nama Notaris - Akta"
														inputID="nama-notaris-akta-pendirian"
														name="nama_notaris_akta_pendirian"
														className="w-full"
														defaultValue={
															profile?.metadata?.nama_notaris_akta_pendirian
														}
													>
														{errors.nama_notaris_akta_pendirian && (
															<p className="text-xs text-red-500">
																silahkan isi
															</p>
														)}
													</CustomLabelInput>
													<CustomLabelInput
														labelID="kedudukan-pendirian"
														labelName="Kedudukan"
														inputID="kedudukan-pendirian"
														name="kedudukan_pendirian"
														className="w-full"
														defaultValue={
															profile?.metadata?.kedudukan_pendirian
														}
													>
														{errors.kedudukan_pendirian && (
															<p className="text-xs text-red-500">
																silahkan isi
															</p>
														)}
													</CustomLabelInput>
													<CustomLabelInput
														labelID="nomor-akta-pendirian"
														labelName="Nomor Akta"
														inputID="nomor-akta-pendirian"
														name="nomor_akta_pendirian"
														className="w-full"
														defaultValue={
															profile?.metadata?.nomor_akta_pendirian
														}
													>
														{errors.nomor_akta_pendirian && (
															<p className="text-xs text-red-500">
																silahkan isi
															</p>
														)}
													</CustomLabelInput>
													<CustomDatepicker
														labelID="tanggal-akta"
														labelName="Tanggal Akta"
														open={openAktaPendirian}
														setOpen={setopenAktaPendirian}
														dateID="tanggal-akta"
														useDefaultIcon={false}
														dateName={
															aktaPendirianDate === undefined
																? "Pilih Tanggal"
																: format(
																		aktaPendirianDate as string,
																		"dd/MM/yyyy",
																	)
														}
														selected={
															aktaPendirianDate === undefined
																? new Date()
																: (aktaPendirianDate as Date)
														}
														month={
															aktaPendirianDate === undefined
																? new Date()
																: (aktaPendirianDate as Date)
														}
														onSelect={(date) => {
															setaktaPendirianDate(date);
															setopenAktaPendirian(false);
														}}
														onMonthChange={(data) => setaktaPendirianDate(data)}
													>
														{errors.tanggal_akta_pendirian && (
															<p className="text-xs text-red-500">
																silahkan pilih
															</p>
														)}
													</CustomDatepicker>
													<p className="font-quicksand font-bold text-blue-process">
														Surat Pengesahan Kemenkumham (AHU)
													</p>
													<CustomLabelInput
														labelID="nomor-sk-ahu"
														labelName="Nomor SK AHU"
														inputID="nomor-sk-ahu"
														name="nomor_sk_ahu"
														className="w-full"
														defaultValue={profile?.metadata?.nomor_sk_ahu}
													>
														{errors.nomor_sk_ahu && (
															<p className="text-xs text-red-500">
																silahkan isi
															</p>
														)}
													</CustomLabelInput>
													<CustomDatepicker
														labelID="tanggal-skahu"
														labelName="Tanggal SK AHU"
														open={openTanggalSKAHU}
														setOpen={setTanggalSKAHU}
														dateID="tanggal-skahu"
														useDefaultIcon={false}
														dateName={
															SKAHUDate === undefined
																? "Pilih Tanggal"
																: format(SKAHUDate as string, "dd/MM/yyyy")
														}
														selected={
															SKAHUDate === undefined
																? new Date()
																: (SKAHUDate as Date)
														}
														month={
															SKAHUDate === undefined
																? new Date()
																: (SKAHUDate as Date)
														}
														onSelect={(date) => {
															setSKAHUDate(date);
															setTanggalSKAHU(false);
														}}
														onMonthChange={(data) => setSKAHUDate(data)}
													>
														{errors.tanggal_sk_ahu && (
															<p className="text-xs text-red-500">
																silahkan pilih
															</p>
														)}
													</CustomDatepicker>
													<p className="font-quicksand font-bold text-blue-process">
														Akta Perubahan (jika ada)
													</p>
													<CustomLabelInput
														labelID="nama-notaris-akta-perubahan"
														labelName="Nama Notaris Akta "
														inputID="nama-notaris-akta-perubahan"
														name="nama_notaris_akta_perubahan"
														className="w-full"
														defaultValue={
															profile?.metadata?.nama_notaris_akta_perubahan
														}
													/>
													<CustomLabelInput
														labelID="kedudukan-perubahan"
														labelName="Kedudukan"
														inputID="kedudukan-perubahan"
														name="kedudukan_perubahan"
														className="w-full"
														defaultValue={
															profile?.metadata?.kedudukan_perubahan
														}
													/>
													<CustomLabelInput
														labelID="nomor-akta-perubahan"
														labelName="Nomor Akta"
														inputID="nomor-akta-perubahan"
														name="nomor_akta_perubahan"
														className="w-full"
														defaultValue={
															profile?.metadata?.nomor_akta_perubahan
														}
													/>
													<CustomDatepicker
														labelID="tanggal-akta-perubahan"
														labelName="Tanggal Akta"
														open={openTanggalAktaPerubahan}
														setOpen={setOpenTanggalAktaPerubahan}
														dateID="tanggal-akta-perubahan"
														useDefaultIcon={false}
														dateName={
															aktaPerubahanDate === undefined
																? "Pilih Tanggal"
																: format(
																		aktaPerubahanDate as string,
																		"dd/MM/yyyy",
																	)
														}
														selected={
															aktaPerubahanDate === undefined
																? new Date()
																: (aktaPerubahanDate as Date)
														}
														month={
															aktaPerubahanDate === undefined
																? new Date()
																: (aktaPerubahanDate as Date)
														}
														onSelect={(date) => {
															setAktaPerubahanDate(date);
															setOpenTanggalAktaPerubahan(false);
														}}
														onMonthChange={(data) => setAktaPerubahanDate(data)}
													/>
													<p className="font-quicksand font-bold text-blue-process">
														SK AHU Pengesahan Perubahan (jika ada)
													</p>
													<CustomLabelInput
														labelID="nomor-skahu-pengesahan"
														labelName="Nomor SK AHU"
														inputID="nomor-skahu-pengesahan"
														name="nomor_sk_ahu_pengesahan"
														className="w-full"
														defaultValue={
															profile?.metadata?.nomor_sk_ahu_pengesahan
														}
													/>

													<CustomDatepicker
														labelID="tanggal-skahu-pengesahan"
														labelName="Tanggal SK AHU"
														open={openTanggalSKAHUPengesahann}
														setOpen={setTanggalSKAHUPengesahann}
														dateID="tanggal-skahu-pengesahan"
														useDefaultIcon={false}
														dateName={
															SKAHUPengesahannDate === undefined
																? "Pilih Tanggal"
																: format(
																		SKAHUPengesahannDate as string,
																		"dd/MM/yyyy",
																	)
														}
														selected={
															SKAHUPengesahannDate === undefined
																? new Date()
																: (SKAHUPengesahannDate as Date)
														}
														month={
															SKAHUPengesahannDate === undefined
																? new Date()
																: (SKAHUPengesahannDate as Date)
														}
														onSelect={(date) => {
															setSKAHUPengesahannDate(date);
															setTanggalSKAHUPengesahann(false);
														}}
														onMonthChange={(data) =>
															setSKAHUPengesahannDate(data)
														}
													/>

													<CustomLabelInput
														labelID="pejabat-bertindak"
														labelName="Pejabat bertindak untuk & atas nama PT"
														inputID="pejabat-bertindak"
														name="pejabat_bertindak"
														className="w-full"
														defaultValue={profile?.metadata?.pejabat_bertindak}
													>
														{errors.pejabat_bertindak && (
															<p className="text-xs text-red-500">
																silahkan isi
															</p>
														)}
													</CustomLabelInput>
												</div>
											)}

											{profile.category === "Universitas/Perguruan Tinggi" && (
												<div className="px-4 space-y-6">
													<CustomLabelInput
														labelID="nama-institusi"
														labelName="Nama Institusi"
														inputID="nama-institusi"
														name="nama_institusi"
														className="w-full"
														defaultValue={profile?.metadata?.nama_institusi}
													>
														{errors.nama_institusi && (
															<p className="text-xs text-red-500">
																silahkan isi
															</p>
														)}
													</CustomLabelInput>
													<CustomLabelInput
														labelID="nama-pejabat"
														labelName="Nama Pejabat (Rektor/Dekan/Direktur Unit)"
														inputID="nama-pejabat"
														name="nama_pejabat"
														className="w-full"
														defaultValue={profile?.metadata?.nama_pejabat}
													>
														{errors.nama_pejabat && (
															<p className="text-xs text-red-500">
																silahkan isi
															</p>
														)}
													</CustomLabelInput>
													<CustomLabelInput
														labelID="dasar-kewenangan-bertindak"
														labelName="Dasar Kewenangan Bertindak"
														inputID="dasar-kewenangan-bertindak"
														name="dasar_kewenangan_bertindak"
														className="w-full"
														defaultValue={
															profile?.metadata?.dasar_kewenangan_bertindak
														}
													>
														{errors.dasar_kewenangan_bertindak && (
															<p className="text-xs text-red-500">
																silahkan isi
															</p>
														)}
													</CustomLabelInput>
													<CustomLabelInput
														labelID="dasar-hukum-pendirian"
														labelName="Dasar Hukum Pendirian PTN/PTS"
														inputID="dasar-hukum-pendirian"
														name="dasar_hukum_pendirian"
														className="w-full"
														defaultValue={
															profile?.metadata?.dasar_hukum_pendirian
														}
													>
														{errors.dasar_hukum_pendirian && (
															<p className="text-xs text-red-500">
																silahkan isi
															</p>
														)}
													</CustomLabelInput>
												</div>
											)}
											{profile.category ===
												"Kementerian/Lembaga Pemerintah" && (
												<div className="px-4 space-y-6">
													<CustomLabelInput
														labelID="nama-institusi"
														labelName="Nama Institusi"
														inputID="nama-institusi"
														name="nama_institusi"
														className="w-full"
														defaultValue={profile?.metadata?.nama_institusi}
													>
														{errors.nama_institusi && (
															<p className="text-xs text-red-500">
																silahkan isi
															</p>
														)}
													</CustomLabelInput>
													<CustomLabelInput
														labelID="nama-pejabat-penandatangan"
														labelName="Nama Pejabat Penandatangan"
														inputID="nama-pejabat-penandatangan"
														name="nama_pejabat_penandatangan"
														className="w-full"
														defaultValue={
															profile?.metadata?.nama_pejabat_penandatangan
														}
													>
														{errors.nama_pejabat_penandatangan && (
															<p className="text-xs text-red-500">
																silahkan isi
															</p>
														)}
													</CustomLabelInput>
													<CustomLabelInput
														labelID="dasar-kewenangan-bertindak"
														labelName="Dasar Kewenangan Bertindak"
														inputID="dasar-kewenangan-bertindak"
														name="dasar_kewenangan_bertindak"
														className="w-full"
														defaultValue={
															profile?.metadata?.dasar_kewenangan_bertindak
														}
													>
														{errors.dasar_kewenangan_bertindak && (
															<p className="text-xs text-red-500">
																silahkan isi
															</p>
														)}
													</CustomLabelInput>
													<CustomLabelInput
														labelID="dasar-pembentukan-kl"
														labelName="Dasar Pembentukan KL (opsional)"
														inputID="dasar-pembentukan-kl"
														name="dasar_pembentukan_kl"
														className="w-full"
														defaultValue={
															profile?.metadata?.dasar_pembentukan_kl
														}
													/>
												</div>
											)}

											{profile.category === "Yayasan" && (
												<div className="px-4 space-y-6">
													<CustomLabelInput
														labelID="nama-yayasan"
														labelName="Nama Yayasan"
														inputID="nama-yayasan"
														name="nama_yayasan"
														className="w-full"
														defaultValue={profile?.metadata?.nama_yayasan}
													>
														{errors.nama_yayasan && (
															<p className="text-xs text-red-500">
																silahkan isi
															</p>
														)}
													</CustomLabelInput>
													<CustomLabelInput
														labelID="nama-pengurus-yayasan"
														labelName="Nama Pembina/Pengurus/Pengawas yang berwenang"
														inputID="nama-pengurus-yayasan"
														name="nama_pengurus_yayasan"
														className="w-full"
														defaultValue={
															profile?.metadata?.nama_pengurus_yayasan
														}
													>
														{errors.nama_pengurus_yayasan && (
															<p className="text-xs text-red-500">
																silahkan isi
															</p>
														)}
													</CustomLabelInput>
													<p className="font-quicksand font-bold text-blue-process">
														Akta Pendirian Yayasan
													</p>
													<CustomLabelInput
														labelID="nomor-akta-pendirian"
														labelName="Nomor Akta"
														inputID="nomor-akta-pendirian"
														name="nomor_akta_pendirian"
														className="w-full"
														defaultValue={
															profile?.metadata?.nomor_akta_pendirian
														}
													>
														{errors.nomor_akta_pendirian && (
															<p className="text-xs text-red-500">
																silahkan isi
															</p>
														)}
													</CustomLabelInput>
													<CustomDatepicker
														labelID="tanggal-akta"
														labelName="Tanggal Akta"
														open={openAktaPendirian}
														setOpen={setopenAktaPendirian}
														dateID="tanggal-akta"
														useDefaultIcon={false}
														dateName={
															aktaPendirianDate === undefined
																? "Pilih Tanggal"
																: format(
																		aktaPendirianDate as string,
																		"dd/MM/yyyy",
																	)
														}
														selected={
															aktaPendirianDate === undefined
																? new Date()
																: (aktaPendirianDate as Date)
														}
														month={
															aktaPendirianDate === undefined
																? new Date()
																: (aktaPendirianDate as Date)
														}
														onSelect={(date) => {
															setaktaPendirianDate(date);
															setopenAktaPendirian(false);
														}}
														onMonthChange={(data) => setaktaPendirianDate(data)}
													>
														{errors.tanggal_akta_pendirian && (
															<p className="text-xs text-red-500">
																silahkan pilih
															</p>
														)}
													</CustomDatepicker>
													<p className="font-quicksand font-bold text-blue-process">
														SK AHU pengesahan Yayasan
													</p>
													<CustomLabelInput
														labelID="nomor-akta-skahu-pengesahan"
														labelName="Nomor SK AHU"
														inputID="nomor-akta-skahu-pengesahan"
														name="nomor_sk_ahu_pengesahan"
														className="w-full"
														defaultValue={
															profile?.metadata?.nomor_sk_ahu_pengesahan
														}
													>
														{errors.nomor_sk_ahu_pengesahan && (
															<p className="text-xs text-red-500">
																silahkan isi
															</p>
														)}
													</CustomLabelInput>
													<CustomDatepicker
														labelID="tanggal-skahu-pengesahan"
														labelName="Tanggal SK AHU"
														open={openTanggalSKAHUPengesahann}
														setOpen={setTanggalSKAHUPengesahann}
														dateID="tanggal-skahu-pengesahan"
														useDefaultIcon={false}
														dateName={
															SKAHUPengesahannDate === undefined
																? "Pilih Tanggal"
																: format(
																		SKAHUPengesahannDate as string,
																		"dd/MM/yyyy",
																	)
														}
														selected={
															SKAHUPengesahannDate === undefined
																? new Date()
																: (SKAHUPengesahannDate as Date)
														}
														month={
															SKAHUPengesahannDate === undefined
																? new Date()
																: (SKAHUPengesahannDate as Date)
														}
														onSelect={(date) => {
															setSKAHUPengesahannDate(date);
															setTanggalSKAHUPengesahann(false);
														}}
														onMonthChange={(data) =>
															setSKAHUPengesahannDate(data)
														}
													>
														{errors.tanggal_akta_pendirian && (
															<p className="text-xs text-red-500">
																silahkan pilih
															</p>
														)}
													</CustomDatepicker>
													<p className="font-quicksand font-bold text-blue-process">
														Akta perubahan (Jika ada)
													</p>
													<CustomLabelInput
														labelID="nomor-akta-perubahan"
														labelName="Nomor Akta"
														inputID="nomor-akta-perubahan"
														name="nomor_akta_perubahan"
														className="w-full"
														defaultValue={
															profile?.metadata?.nomor_akta_perubahan
														}
													/>
													<CustomDatepicker
														labelID="tanggal-akta-perubahan"
														labelName="Tanggal Akta"
														open={openTanggalAktaPerubahan}
														setOpen={setOpenTanggalAktaPerubahan}
														dateID="tanggal-akta-perubahan"
														useDefaultIcon={false}
														dateName={
															aktaPerubahanDate === undefined
																? "Pilih Tanggal"
																: format(
																		aktaPerubahanDate as string,
																		"dd/MM/yyyy",
																	)
														}
														selected={
															aktaPerubahanDate === undefined
																? new Date()
																: (aktaPerubahanDate as Date)
														}
														month={
															aktaPerubahanDate === undefined
																? new Date()
																: (aktaPerubahanDate as Date)
														}
														onSelect={(date) => {
															setAktaPerubahanDate(date);
															setOpenTanggalAktaPerubahan(false);
														}}
														onMonthChange={(data) => setAktaPerubahanDate(data)}
													/>
												</div>
											)}

											{profile.category === "NGO/BUMN/Asing" && (
												<div className="px-4 space-y-6">
													<CustomLabelInput
														labelID="pejabat-penandatangan"
														labelName="Nama Pejabat Penandatangan"
														inputID="pejabat-penandatangan"
														name="nama_pejabat_penandatangan"
														className="w-full"
														defaultValue={
															profile?.metadata?.nama_pejabat_penandatangan
														}
													>
														{errors.nama_pejabat_penandatangan && (
															<p className="text-xs text-red-500">
																silahkan isi
															</p>
														)}
													</CustomLabelInput>
												</div>
											)}
										</div>

										<div className="px-4 space-y-6">
											<p className="text-meteorite font-quicksand font-bold">
												Lampiran
											</p>
											{attachments?.map((attachment) => (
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
															setAttachments(
																attachments.map((doc) =>
																	doc.app_id === attachment.app_id
																		? { ...doc, file }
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

													if (attachments) {
														setAttachments([
															...attachments,
															{ app_id: uuidv4(), file },
														]);
													}
													setAttachmentExceeded(false);
												}}
											>
												{attachmentExceeded && (
													<p className="text-xs text-red-500 text-center">
														Ukuran file tidak boleh lebih dari 10MB
													</p>
												)}
											</CustomUploader>
										</div>

										<div className="flex flex-col items-center justify-center gap-4 pt-4">
											<CustomButton
												text={
													!processing
														? "Update Profil"
														: "Profil sedang disimpan..."
												}
												variant="primary_ui"
												type="submit"
												disabled={processing}
												className="w-[230px] bg-dallas-green hover:bg-dallas-green"
											/>
											<CustomButton
												text="Logout"
												variant="primary_ui"
												type="button"
												disabled={processing}
												onClick={() => handleLogout()}
												className="w-[230px] bg-white text-warm-red hover:bg-white"
											/>
										</div>
									</div>
								)}
							</Form>
						)}

						{profile.partner === null && (
							<div className="space-y-10">
								<FormSection name="Profil" useAnotherElement className="px-0">
									<div className="my-auto text-sm">
										<span className="text-soft-gray">ID User: </span>{" "}
										<span className="font-semibold">{profile.code}</span>
									</div>
								</FormSection>

								<form className="space-y-10 px-8" onSubmit={submit}>
									<CustomLabelInput
										labelID="name"
										inputID="name"
										labelName="Nama Lengkap"
										defaultValue={profile.name}
										onChangeInput={(e) => setData("name", e.target.value)}
									>
										{errors.name && (
											<p className="text-xs text-red-500">silahkan isi</p>
										)}
									</CustomLabelInput>
									<CustomLabelInput
										labelID="occupation"
										inputID="occupation"
										labelName="Jabatan"
										defaultValue={profile.occupation}
										onChangeInput={(e) => setData("occupation", e.target.value)}
									>
										{errors.occupation && (
											<p className="text-xs text-red-500">silahkan isi</p>
										)}
									</CustomLabelInput>
									<CustomLabelInput
										labelID="email"
										inputID="email"
										type="email"
										labelName="Email"
										className="pt-2 text-soft-gray"
										disabled
										defaultValue={profile.email}
									>
										{errors.email && (
											<p className="text-xs text-red-500">silahkan isi</p>
										)}
									</CustomLabelInput>

									<CustomLabelInput
										labelID="phone_number"
										inputID="phone_number"
										labelName="No Ponsel"
										className="pt-2"
										defaultValue={profile.phone_number}
										onChangeInput={(e) =>
											setData("phone_number", e.target.value)
										}
									>
										{errors.phone_number && (
											<p className="text-xs text-red-500">silahkan isi</p>
										)}
									</CustomLabelInput>
									<CustomSelectbox
										items={[
											{
												app_id: "Laki-laki",
												name: "Laki-laki",
												type: "gender-type",
											},
											{
												app_id: "wanita",
												name: "Wanita",
												type: "gender-type",
											},
										]}
										labelID="gender"
										selectID="gender"
										labelName="Jenis Kelamin"
										defaultValue={profile.gender}
										onValueChange={(e) => setData("gender", e)}
									>
										{errors.gender && (
											<p className="text-xs text-red-500">silahkan isi</p>
										)}
									</CustomSelectbox>
									<CustomDatepicker
										labelID="birthdate"
										labelName="Tanggal Lahir"
										open={open}
										setOpen={setOpen}
										dateID="birthdate"
										useDefaultIcon={false}
										dateName={
											data.birthdate === undefined
												? "Pilih Tanggal"
												: formatDate(data.birthdate, {
														dateStyle: "short",
													})
										}
										selected={
											data.birthdate === undefined
												? new Date()
												: new Date(`${data.birthdate}Z`)
										}
										onSelect={(date) => {
											setOpen(false);
											setData("birthdate", date);
										}}
										month={
											data.birthdate === undefined
												? new Date()
												: new Date(`${data.birthdate}Z`)
										}
										onMonthChange={(date) => setData("birthdate", date)}
									>
										{errors.birthdate && (
											<p className="text-xs text-red-500">silahkan isi</p>
										)}
									</CustomDatepicker>

									<div className="flex flex-col items-center justify-center gap-4 pt-4">
										<CustomButton
											text={
												!processing
													? "Update Profil"
													: "Profil sedang disimpan..."
											}
											variant="primary_ui"
											type="submit"
											disabled={processing}
											className="w-[230px] bg-dallas-green hover:bg-dallas-green"
										/>
										<CustomButton
											text="Logout"
											variant="primary_ui"
											type="button"
											disabled={processing}
											onClick={() => handleLogout()}
											className="w-[230px] bg-white text-warm-red hover:bg-white"
										/>
									</div>
								</form>
							</div>
						)}
					</div>
				</div>
			</MobileLayout>
			<DesktopLayout>
				<div className="space-y-10 overflow-auto px-[190px] pt-10 pb-48">
					<p className="font-quicksand text-2xl font-bold text-blue-ui-dark">
						Profil
					</p>

					{profile.partner !== null && (
						<Form
							className="space-y-4 px-4"
							action="/profile"
							method="put"
							transform={(data) => ({
								...data,
								category: profile.category,
								partner_logo: logo,
								tanggal_akta_pendirian: aktaPendirianDate,
								tanggal_sk_ahu: SKAHUDate,
								tanggal_akta_perubahan: aktaPerubahanDate,
								tanggal_sk_ahu_pengesahan: SKAHUPengesahannDate,
								attachments: attachments?.map((d) => {
									return {
										...d,
									};
								}),
							})}
							onSuccess={() => {
								console.log("kesini");
								router.reload({
									only: ["profile"],
								});
								toast.success("Profil berhasil disimpan", {
									position: "top-center",
								});
							}}
							options={{
								preserveScroll: true,
								preserveState: true,
							}}
						>
							{({ errors, processing }) => (
								<div className="space-y-8">
									<div className="space-y-8">
										<FormSection
											name="Data Mitra"
											className="px-0"
											useAnotherElement
										>
											{profile?.is_verified && (
												<div className="flex gap-2">
													<img src="/verified.svg" alt="Verified icon" />
													<p className="text-xs text-soft-gray my-auto">
														Terverifikasi
													</p>
												</div>
											)}
											{!profile?.is_verified && (
												<div className="flex gap-2">
													<img
														src="/not_verified.svg"
														alt="Not Verified icon"
													/>
													<p className="text-[9px] text-soft-gray my-auto">
														Belum Terverifikasi
													</p>
												</div>
											)}
										</FormSection>
										<div className="px-4 space-y-6">
											<CustomLabelInput
												labelID="partner-type"
												labelName="Jenis Mitra"
												inputID="partner-type"
												name="name"
												disabled
												className="text-soft-gray"
												defaultValue={profile?.category}
											/>

											<CustomLabelInput
												labelID="partner-name"
												labelName="Nama Mitra / Organisasi"
												inputID="partner-name"
												name="name"
												defaultValue={profile?.name}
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
												defaultValue={profile?.address}
											>
												{errors.address && (
													<p className="text-xs text-red-500">silahkan isi</p>
												)}
											</CustomLabelInput>
										</div>
									</div>

									<div className="space-y-8">
										<FormSection name="PIC" className="px-0" />
										<div className="px-4 space-y-6">
											<CustomLabelInput
												labelID="partner-pic-name"
												labelName="Nama Mitra PIC"
												inputID="partner-pic-name"
												name="pic_name"
												defaultValue={profile.pic_name}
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
												disabled
												className="text-soft-gray"
												defaultValue={profile.email}
											>
												{errors.email && (
													<p className="text-xs text-red-500">silahkan isi</p>
												)}
											</CustomLabelInput>

											<div className="flex max-w-full gap-4">
												<CustomLabelInput
													labelID="partner-pic-occupation"
													labelName="Jabatan"
													inputID="partner-pic-occupation"
													name="pic_occupation"
													className="w-full"
													defaultValue={profile?.occupation}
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
														className="border-t-0 border-r-0 border-b-2 border-l-0 p-0 shadow-none outline-0 focus:border-blue-sky focus:ring-0 w-full"
														value={picPartnerContact}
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

											{logo === undefined ? (
												<div className="space-y-2 font-inter">
													<button
														type="button"
														onClick={() => fileInputRef?.current?.click()}
														className="flex w-full items-center justify-center gap-4 rounded-[20px] border border-dashed border-gray-lite px-4 py-5"
													>
														<img src="/upload.svg" alt="Upload Icon" />
														<p className="text-sm text-gray-lite">
															Logo Mitra (opsional)
														</p>
														<input
															type="file"
															hidden
															ref={fileInputRef}
															accept="image/jpg, image/jpeg, image/png"
															onChange={(e) => {
																const file = e.target?.files?.[0];
																const maximumSize = 10485760; // 10MB
																if (file && file.size > maximumSize) {
																	e.target.value = "";
																	return;
																}
																setLogo(file);
															}}
															name="partner-logo"
														/>
													</button>
													<p className="text-center text-[10px] text-gray-lite italic">
														Ukuran file maksimal 1MB, file yang dapat diupload
														PNG/JPG"
													</p>
												</div>
											) : (
												<div className="flex gap-2 w-full">
													<CustomFilePreview classNames="w-full">
														<div>
															<p className="text-sm text-soft-gray">
																Logo Mitra
															</p>
															<p className="text-meteorite">
																{logo instanceof File ? logo.name : logo}
															</p>
														</div>
													</CustomFilePreview>

													{(profile.logo !== undefined ||
														logo !== undefined) && (
														<button
															type="button"
															onClick={() => setLogo(undefined)}
														>
															<img src="/trash.svg" alt="Trash Icon" />
														</button>
													)}
												</div>
											)}
										</div>
									</div>

									<div className="space-y-8">
										<FormSection name="Mitra" className="px-0" />

										{profile.category === "Individu" && (
											<div className="px-4 space-y-6">
												<div className="flex w-full flex-col gap-2">
													<Label
														htmlFor="nik"
														className="text-xs text-soft-gray"
													>
														Nomor NIK
													</Label>
													<input
														name="nik"
														id="nik"
														className="border-t-0 border-r-0 border-b-2 border-l-0 p-0 shadow-none outline-0 focus:border-blue-sky focus:ring-0 w-full"
														value={picNIK}
														onChange={(e) => {
															const inputValue = e.target.value.replace(
																/[^0-9]/g,
																"",
															);
															setPicNIK(inputValue);
														}}
														maxLength={20}
													/>
													{errors.nik && (
														<p className="text-xs text-red-500">{errors.nik}</p>
													)}
												</div>

												<CustomLabelInput
													labelID="dasar-bertindak"
													labelName="Dasar Bertindak (opsional)"
													inputID="dasar-bertindak"
													name="dasar_bertindak"
													className="w-full"
													defaultValue={profile?.metadata?.dasar_bertindak}
												>
													{errors.dasar_bertindak && (
														<p className="text-xs text-red-500">silahkan isi</p>
													)}
												</CustomLabelInput>
											</div>
										)}

										{profile.category === "PT (Perseroan Terbatas)" && (
											<div className="px-4 space-y-6">
												<CustomLabelInput
													labelID="nama-direktur-atau-pejabat"
													labelName="Nama Direktur atau Pejabat yang sah mewakili"
													inputID="nama-direktur-atau-pejabat"
													name="nama_direktur_atau_pejabat"
													className="w-full"
													defaultValue={
														profile?.metadata?.nama_direktur_atau_pejabat
													}
												>
													{errors.nama_direktur_atau_pejabat && (
														<p className="text-xs text-red-500">silahkan isi</p>
													)}
												</CustomLabelInput>
												<CustomLabelInput
													labelID="dasar-kewenangan-bertindak"
													labelName="Dasar Kewenangan Bertindak (opsional)"
													inputID="dasar-kewenangan-bertindak"
													name="dasar_kewenangan_bertindak"
													className="w-full"
													defaultValue={
														profile?.metadata?.dasar_kewenangan_bertindak
													}
												/>
												<p className="font-quicksand font-bold text-blue-process">
													Akta Pendirian PT
												</p>
												<CustomLabelInput
													labelID="nama-notaris-akta-pendirian"
													labelName="Nama Notaris - Akta"
													inputID="nama-notaris-akta-pendirian"
													name="nama_notaris_akta_pendirian"
													className="w-full"
													defaultValue={
														profile?.metadata?.nama_notaris_akta_pendirian
													}
												>
													{errors.nama_notaris_akta_pendirian && (
														<p className="text-xs text-red-500">silahkan isi</p>
													)}
												</CustomLabelInput>
												<CustomLabelInput
													labelID="kedudukan-pendirian"
													labelName="Kedudukan"
													inputID="kedudukan-pendirian"
													name="kedudukan_pendirian"
													className="w-full"
													defaultValue={profile?.metadata?.kedudukan_pendirian}
												>
													{errors.kedudukan_pendirian && (
														<p className="text-xs text-red-500">silahkan isi</p>
													)}
												</CustomLabelInput>
												<CustomLabelInput
													labelID="nomor-akta-pendirian"
													labelName="Nomor Akta"
													inputID="nomor-akta-pendirian"
													name="nomor_akta_pendirian"
													className="w-full"
													defaultValue={profile?.metadata?.nomor_akta_pendirian}
												>
													{errors.nomor_akta_pendirian && (
														<p className="text-xs text-red-500">silahkan isi</p>
													)}
												</CustomLabelInput>
												<CustomDatepicker
													labelID="tanggal-akta"
													labelName="Tanggal Akta"
													open={openAktaPendirianDesktop}
													setOpen={setopenAktaPendirianDesktop}
													dateID="tanggal-akta"
													useDefaultIcon={false}
													dateName={
														aktaPendirianDate === undefined
															? "Pilih Tanggal"
															: format(
																	aktaPendirianDate as string,
																	"dd/MM/yyyy",
																)
													}
													selected={
														aktaPendirianDate === undefined
															? new Date()
															: (aktaPendirianDate as Date)
													}
													month={
														aktaPendirianDate === undefined
															? new Date()
															: (aktaPendirianDate as Date)
													}
													onSelect={(date) => {
														setaktaPendirianDate(date);
														setopenAktaPendirianDesktop(false);
													}}
													onMonthChange={(data) => setaktaPendirianDate(data)}
												>
													{errors.tanggal_akta_pendirian && (
														<p className="text-xs text-red-500">
															silahkan pilih
														</p>
													)}
												</CustomDatepicker>
												<p className="font-quicksand font-bold text-blue-process">
													Surat Pengesahan Kemenkumham (AHU)
												</p>
												<CustomLabelInput
													labelID="nomor-sk-ahu"
													labelName="Nomor SK AHU"
													inputID="nomor-sk-ahu"
													name="nomor_sk_ahu"
													className="w-full"
													defaultValue={profile?.metadata?.nomor_sk_ahu}
												>
													{errors.nomor_sk_ahu && (
														<p className="text-xs text-red-500">silahkan isi</p>
													)}
												</CustomLabelInput>
												<CustomDatepicker
													labelID="tanggal-skahu"
													labelName="Tanggal SK AHU"
													open={openTanggalSKAHUDesktop}
													setOpen={setTanggalSKAHUDesktop}
													dateID="tanggal-skahu"
													useDefaultIcon={false}
													dateName={
														SKAHUDate === undefined
															? "Pilih Tanggal"
															: format(SKAHUDate as string, "dd/MM/yyyy")
													}
													selected={
														SKAHUDate === undefined
															? new Date()
															: (SKAHUDate as Date)
													}
													month={
														SKAHUDate === undefined
															? new Date()
															: (SKAHUDate as Date)
													}
													onSelect={(date) => {
														setSKAHUDate(date);
														setTanggalSKAHUDesktop(false);
													}}
													onMonthChange={(data) => setSKAHUDate(data)}
												>
													{errors.tanggal_sk_ahu && (
														<p className="text-xs text-red-500">
															silahkan pilih
														</p>
													)}
												</CustomDatepicker>
												<p className="font-quicksand font-bold text-blue-process">
													Akta Perubahan (jika ada)
												</p>
												<CustomLabelInput
													labelID="nama-notaris-akta-perubahan"
													labelName="Nama Notaris Akta "
													inputID="nama-notaris-akta-perubahan"
													name="nama_notaris_akta_perubahan"
													className="w-full"
													defaultValue={
														profile?.metadata?.nama_notaris_akta_perubahan
													}
												/>
												<CustomLabelInput
													labelID="kedudukan-perubahan"
													labelName="Kedudukan"
													inputID="kedudukan-perubahan"
													name="kedudukan_perubahan"
													className="w-full"
													defaultValue={profile?.metadata?.kedudukan_perubahan}
												/>
												<CustomLabelInput
													labelID="nomor-akta-perubahan"
													labelName="Nomor Akta"
													inputID="nomor-akta-perubahan"
													name="nomor_akta_perubahan"
													className="w-full"
													defaultValue={profile?.metadata?.nomor_akta_perubahan}
												/>
												<CustomDatepicker
													labelID="tanggal-akta-perubahan"
													labelName="Tanggal Akta"
													open={openTanggalAktaPerubahanDesktop}
													setOpen={setOpenTanggalAktaPerubahanDesktop}
													dateID="tanggal-akta-perubahan"
													useDefaultIcon={false}
													dateName={
														aktaPerubahanDate === undefined
															? "Pilih Tanggal"
															: format(
																	aktaPerubahanDate as string,
																	"dd/MM/yyyy",
																)
													}
													selected={
														aktaPerubahanDate === undefined
															? new Date()
															: (aktaPerubahanDate as Date)
													}
													month={
														aktaPerubahanDate === undefined
															? new Date()
															: (aktaPerubahanDate as Date)
													}
													onSelect={(date) => {
														setAktaPerubahanDate(date);
														setOpenTanggalAktaPerubahanDesktop(false);
													}}
													onMonthChange={(data) => setAktaPerubahanDate(data)}
												/>
												<p className="font-quicksand font-bold text-blue-process">
													SK AHU Pengesahan Perubahan (jika ada)
												</p>
												<CustomLabelInput
													labelID="nomor-skahu-pengesahan"
													labelName="Nomor SK AHU"
													inputID="nomor-skahu-pengesahan"
													name="nomor_sk_ahu_pengesahan"
													className="w-full"
													defaultValue={
														profile?.metadata?.nomor_sk_ahu_pengesahan
													}
												/>

												<CustomDatepicker
													labelID="tanggal-skahu-pengesahan"
													labelName="Tanggal SK AHU"
													open={openTanggalSKAHUPengesahannDesktop}
													setOpen={setTanggalSKAHUPengesahannDesktop}
													dateID="tanggal-skahu-pengesahan"
													useDefaultIcon={false}
													dateName={
														SKAHUPengesahannDate === undefined
															? "Pilih Tanggal"
															: format(
																	SKAHUPengesahannDate as string,
																	"dd/MM/yyyy",
																)
													}
													selected={
														SKAHUPengesahannDate === undefined
															? new Date()
															: (SKAHUPengesahannDate as Date)
													}
													month={
														SKAHUPengesahannDate === undefined
															? new Date()
															: (SKAHUPengesahannDate as Date)
													}
													onSelect={(date) => {
														setSKAHUPengesahannDate(date);
														setTanggalSKAHUPengesahannDesktop(false);
													}}
													onMonthChange={(data) =>
														setSKAHUPengesahannDate(data)
													}
												/>

												<CustomLabelInput
													labelID="pejabat-bertindak"
													labelName="Pejabat bertindak untuk & atas nama PT"
													inputID="pejabat-bertindak"
													name="pejabat_bertindak"
													className="w-full"
													defaultValue={profile?.metadata?.pejabat_bertindak}
												>
													{errors.pejabat_bertindak && (
														<p className="text-xs text-red-500">silahkan isi</p>
													)}
												</CustomLabelInput>
											</div>
										)}

										{profile.category === "Universitas/Perguruan Tinggi" && (
											<div className="px-4 space-y-6">
												<CustomLabelInput
													labelID="nama-institusi"
													labelName="Nama Institusi"
													inputID="nama-institusi"
													name="nama_institusi"
													className="w-full"
													defaultValue={profile?.metadata?.nama_institusi}
												>
													{errors.nama_institusi && (
														<p className="text-xs text-red-500">silahkan isi</p>
													)}
												</CustomLabelInput>
												<CustomLabelInput
													labelID="nama-pejabat"
													labelName="Nama Pejabat (Rektor/Dekan/Direktur Unit)"
													inputID="nama-pejabat"
													name="nama_pejabat"
													className="w-full"
													defaultValue={profile?.metadata?.nama_pejabat}
												>
													{errors.nama_pejabat && (
														<p className="text-xs text-red-500">silahkan isi</p>
													)}
												</CustomLabelInput>
												<CustomLabelInput
													labelID="dasar-kewenangan-bertindak"
													labelName="Dasar Kewenangan Bertindak"
													inputID="dasar-kewenangan-bertindak"
													name="dasar_kewenangan_bertindak"
													className="w-full"
													defaultValue={
														profile?.metadata?.dasar_kewenangan_bertindak
													}
												>
													{errors.dasar_kewenangan_bertindak && (
														<p className="text-xs text-red-500">silahkan isi</p>
													)}
												</CustomLabelInput>
												<CustomLabelInput
													labelID="dasar-hukum-pendirian"
													labelName="Dasar Hukum Pendirian PTN/PTS"
													inputID="dasar-hukum-pendirian"
													name="dasar_hukum_pendirian"
													className="w-full"
													defaultValue={
														profile?.metadata?.dasar_hukum_pendirian
													}
												>
													{errors.dasar_hukum_pendirian && (
														<p className="text-xs text-red-500">silahkan isi</p>
													)}
												</CustomLabelInput>
											</div>
										)}

										{profile.category === "Kementerian/Lembaga Pemerintah" && (
											<div className="px-4 space-y-6">
												<CustomLabelInput
													labelID="nama-institusi"
													labelName="Nama Institusi"
													inputID="nama-institusi"
													name="nama_institusi"
													className="w-full"
													defaultValue={profile?.metadata?.nama_institusi}
												>
													{errors.nama_institusi && (
														<p className="text-xs text-red-500">silahkan isi</p>
													)}
												</CustomLabelInput>
												<CustomLabelInput
													labelID="nama-pejabat-penandatangan"
													labelName="Nama Pejabat Penandatangan"
													inputID="nama-pejabat-penandatangan"
													name="nama_pejabat_penandatangan"
													className="w-full"
													defaultValue={
														profile?.metadata?.nama_pejabat_penandatangan
													}
												>
													{errors.nama_pejabat_penandatangan && (
														<p className="text-xs text-red-500">silahkan isi</p>
													)}
												</CustomLabelInput>
												<CustomLabelInput
													labelID="dasar-kewenangan-bertindak"
													labelName="Dasar Kewenangan Bertindak"
													inputID="dasar-kewenangan-bertindak"
													name="dasar_kewenangan_bertindak"
													className="w-full"
													defaultValue={
														profile?.metadata?.dasar_kewenangan_bertindak
													}
												>
													{errors.dasar_kewenangan_bertindak && (
														<p className="text-xs text-red-500">silahkan isi</p>
													)}
												</CustomLabelInput>
												<CustomLabelInput
													labelID="dasar-pembentukan-kl"
													labelName="Dasar Pembentukan KL (opsional)"
													inputID="dasar-pembentukan-kl"
													name="dasar_pembentukan_kl"
													className="w-full"
													defaultValue={profile?.metadata?.dasar_pembentukan_kl}
												/>
											</div>
										)}

										{profile.category === "Yayasan" && (
											<div className="px-4 space-y-6">
												<CustomLabelInput
													labelID="nama-yayasan"
													labelName="Nama Yayasan"
													inputID="nama-yayasan"
													name="nama_yayasan"
													className="w-full"
													defaultValue={profile?.metadata?.nama_yayasan}
												>
													{errors.nama_yayasan && (
														<p className="text-xs text-red-500">silahkan isi</p>
													)}
												</CustomLabelInput>
												<CustomLabelInput
													labelID="nama-pengurus-yayasan"
													labelName="Nama Pembina/Pengurus/Pengawas yang berwenang"
													inputID="nama-pengurus-yayasan"
													name="nama_pengurus_yayasan"
													className="w-full"
													defaultValue={
														profile?.metadata?.nama_pengurus_yayasan
													}
												>
													{errors.nama_pengurus_yayasan && (
														<p className="text-xs text-red-500">silahkan isi</p>
													)}
												</CustomLabelInput>
												<p className="font-quicksand font-bold text-blue-process">
													Akta Pendirian Yayasan
												</p>
												<CustomLabelInput
													labelID="nomor-akta-pendirian"
													labelName="Nomor Akta"
													inputID="nomor-akta-pendirian"
													name="nomor_akta_pendirian"
													className="w-full"
													defaultValue={profile?.metadata?.nomor_akta_pendirian}
												>
													{errors.nomor_akta_pendirian && (
														<p className="text-xs text-red-500">silahkan isi</p>
													)}
												</CustomLabelInput>
												<CustomDatepicker
													labelID="tanggal-akta"
													labelName="Tanggal Akta"
													open={openAktaPendirianDesktop}
													setOpen={setopenAktaPendirianDesktop}
													dateID="tanggal-akta"
													useDefaultIcon={false}
													dateName={
														aktaPendirianDate === undefined
															? "Pilih Tanggal"
															: format(
																	aktaPendirianDate as string,
																	"dd/MM/yyyy",
																)
													}
													selected={
														aktaPendirianDate === undefined
															? new Date()
															: (aktaPendirianDate as Date)
													}
													month={
														aktaPendirianDate === undefined
															? new Date()
															: (aktaPendirianDate as Date)
													}
													onSelect={(date) => {
														setaktaPendirianDate(date);
														setopenAktaPendirianDesktop(false);
													}}
													onMonthChange={(data) => setaktaPendirianDate(data)}
												>
													{errors.tanggal_akta_pendirian && (
														<p className="text-xs text-red-500">
															silahkan pilih
														</p>
													)}
												</CustomDatepicker>
												<p className="font-quicksand font-bold text-blue-process">
													SK AHU pengesahan Yayasan
												</p>
												<CustomLabelInput
													labelID="nomor-akta-skahu-pengesahan"
													labelName="Nomor SK AHU"
													inputID="nomor-akta-skahu-pengesahan"
													name="nomor_sk_ahu_pengesahan"
													className="w-full"
													defaultValue={
														profile?.metadata?.nomor_sk_ahu_pengesahan
													}
												>
													{errors.nomor_sk_ahu_pengesahan && (
														<p className="text-xs text-red-500">silahkan isi</p>
													)}
												</CustomLabelInput>
												<CustomDatepicker
													labelID="tanggal-skahu-pengesahan"
													labelName="Tanggal SK AHU"
													open={openTanggalSKAHUPengesahannDesktop}
													setOpen={setTanggalSKAHUPengesahannDesktop}
													dateID="tanggal-skahu-pengesahan"
													useDefaultIcon={false}
													dateName={
														SKAHUPengesahannDate === undefined
															? "Pilih Tanggal"
															: format(
																	SKAHUPengesahannDate as string,
																	"dd/MM/yyyy",
																)
													}
													selected={
														SKAHUPengesahannDate === undefined
															? new Date()
															: (SKAHUPengesahannDate as Date)
													}
													month={
														SKAHUPengesahannDate === undefined
															? new Date()
															: (SKAHUPengesahannDate as Date)
													}
													onSelect={(date) => {
														setSKAHUPengesahannDate(date);
														setTanggalSKAHUPengesahannDesktop(false);
													}}
													onMonthChange={(data) =>
														setSKAHUPengesahannDate(data)
													}
												>
													{errors.tanggal_akta_pendirian && (
														<p className="text-xs text-red-500">
															silahkan pilih
														</p>
													)}
												</CustomDatepicker>
												<p className="font-quicksand font-bold text-blue-process">
													Akta perubahan (Jika ada)
												</p>
												<CustomLabelInput
													labelID="nomor-akta-perubahan"
													labelName="Nomor Akta"
													inputID="nomor-akta-perubahan"
													name="nomor_akta_perubahan"
													className="w-full"
													defaultValue={profile?.metadata?.nomor_akta_perubahan}
												/>
												<CustomDatepicker
													labelID="tanggal-akta-perubahan"
													labelName="Tanggal Akta"
													open={openTanggalAktaPerubahanDesktop}
													setOpen={setOpenTanggalAktaPerubahanDesktop}
													dateID="tanggal-akta-perubahan"
													useDefaultIcon={false}
													dateName={
														aktaPerubahanDate === undefined
															? "Pilih Tanggal"
															: format(
																	aktaPerubahanDate as string,
																	"dd/MM/yyyy",
																)
													}
													selected={
														aktaPerubahanDate === undefined
															? new Date()
															: (aktaPerubahanDate as Date)
													}
													month={
														aktaPerubahanDate === undefined
															? new Date()
															: (aktaPerubahanDate as Date)
													}
													onSelect={(date) => {
														setAktaPerubahanDate(date);
														setOpenTanggalAktaPerubahanDesktop(false);
													}}
													onMonthChange={(data) => setAktaPerubahanDate(data)}
												/>
											</div>
										)}

										{profile.category === "NGO/BUMN/Asing" && (
											<div className="px-4 space-y-6">
												<CustomLabelInput
													labelID="pejabat-penandatangan"
													labelName="Nama Pejabat Penandatangan"
													inputID="pejabat-penandatangan"
													name="nama_pejabat_penandatangan"
													className="w-full"
													defaultValue={
														profile?.metadata?.nama_pejabat_penandatangan
													}
												>
													{errors.nama_pejabat_penandatangan && (
														<p className="text-xs text-red-500">silahkan isi</p>
													)}
												</CustomLabelInput>
											</div>
										)}
									</div>

									<div className="px-4 space-y-6">
										<p className="text-meteorite font-quicksand font-bold">
											Lampiran
										</p>
										{attachments?.map((attachment) => (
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
														setAttachments(
															attachments.map((doc) =>
																doc.app_id === attachment.app_id
																	? { ...doc, file }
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

												if (attachments) {
													setAttachments([
														...attachments,
														{ app_id: uuidv4(), file },
													]);
												}
												setAttachmentExceeded(false);
											}}
										>
											{attachmentExceeded && (
												<p className="text-xs text-red-500 text-center">
													Ukuran file tidak boleh lebih dari 10MB
												</p>
											)}
										</CustomUploader>
									</div>

									<div className="flex flex-col items-center justify-center gap-4 pt-4">
										<CustomButton
											text={
												!processing
													? "Update Profil"
													: "Profil sedang disimpan..."
											}
											variant="primary_ui"
											type="submit"
											disabled={processing}
											className="w-[230px] bg-dallas-green hover:bg-dallas-green cursor-pointer"
										/>
										<CustomButton
											text="Logout"
											variant="primary_ui"
											type="button"
											disabled={processing}
											onClick={() => handleLogout()}
											className="w-[230px] bg-white text-warm-red hover:bg-white cursor-pointer"
										/>
									</div>
								</div>
							)}
						</Form>
					)}

					{profile.partner === null && (
						<div className="space-y-10">
							<FormSection name="Profil" useAnotherElement className="px-0">
								<div className="my-auto text-sm">
									<span className="text-soft-gray">ID User: </span>{" "}
									<span className="font-semibold">{profile.code}</span>
								</div>
							</FormSection>

							<form className="space-y-10 px-8" onSubmit={submit}>
								<div className="grid grid-cols-2 gap-20">
									<CustomLabelInput
										labelID="name"
										inputID="name"
										labelName="Nama Lengkap"
										defaultValue={profile.name}
										onChangeInput={(e) => setData("name", e.target.value)}
									>
										{errors.name && (
											<p className="text-xs text-red-500">silahkan isi</p>
										)}
									</CustomLabelInput>
									<CustomLabelInput
										labelID="occupation"
										inputID="occupation"
										labelName="Jabatan"
										defaultValue={profile.occupation}
										onChangeInput={(e) => setData("occupation", e.target.value)}
									>
										{errors.occupation && (
											<p className="text-xs text-red-500">silahkan isi</p>
										)}
									</CustomLabelInput>
								</div>
								<div className="grid grid-cols-2 gap-20">
									<CustomLabelInput
										labelID="email"
										inputID="email"
										type="email"
										labelName="Email"
										className="pt-2 text-soft-gray"
										disabled
										defaultValue={profile.email}
									>
										{errors.email && (
											<p className="text-xs text-red-500">silahkan isi</p>
										)}
									</CustomLabelInput>
									<CustomSelectbox
										items={[
											{
												app_id: "Laki-laki",
												name: "Laki-laki",
												type: "gender-type",
											},
											{
												app_id: "wanita",
												name: "Wanita",
												type: "gender-type",
											},
										]}
										labelID="gender"
										selectID="gender"
										labelName="Jenis Kelamin"
										defaultValue={profile.gender}
										onValueChange={(e) => setData("gender", e)}
									>
										{errors.gender && (
											<p className="text-xs text-red-500">silahkan isi</p>
										)}
									</CustomSelectbox>
								</div>
								<div className="grid grid-cols-2 gap-20">
									<CustomLabelInput
										labelID="phone_number"
										inputID="phone_number"
										labelName="No Ponsel"
										className="pt-2"
										defaultValue={profile.phone_number}
										onChangeInput={(e) =>
											setData("phone_number", e.target.value)
										}
									>
										{errors.phone_number && (
											<p className="text-xs text-red-500">silahkan isi</p>
										)}
									</CustomLabelInput>
									<div className="flex gap-2">
										<CustomDatepicker
											labelID="birthdate"
											labelName="Tanggal Lahir"
											open={openDesktop}
											setOpen={setOpenDesktop}
											dateID="birthdate"
											useDefaultIcon={false}
											dateName={
												data.birthdate === undefined
													? "Pilih Tanggal"
													: format(data.birthdate, "dd/MM/yyyy")
											}
											selected={
												data.birthdate === undefined
													? new Date()
													: new Date(data.birthdate)
											}
											onSelect={(date) => {
												setOpenDesktop(false);
												setData("birthdate", date);
											}}
											month={
												data.birthdate === undefined
													? new Date()
													: new Date(data.birthdate)
											}
											onMonthChange={(date) => setData("birthdate", date)}
										>
											{errors.birthdate && (
												<p className="text-xs text-red-500">silahkan isi</p>
											)}
										</CustomDatepicker>
									</div>
								</div>

								<div className="flex flex-col items-center justify-center gap-4 pt-4">
									<CustomButton
										text={
											!processing
												? "Update Profil"
												: "Profil sedang disimpan..."
										}
										variant="primary_ui"
										type="submit"
										disabled={processing}
										className="w-[230px] bg-dallas-green hover:bg-dallas-green cursor-pointer"
									/>
									<CustomButton
										text="Logout"
										variant="primary_ui"
										type="button"
										disabled={processing}
										onClick={() => handleLogout()}
										className="w-[230px] bg-white text-warm-red hover:bg-white cursor-pointer"
									/>
								</div>
							</form>
						</div>
					)}
				</div>
			</DesktopLayout>
		</div>
	);
}
