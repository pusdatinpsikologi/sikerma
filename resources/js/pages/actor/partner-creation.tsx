import CustomBreadcrumbDesktop from "@/components/custom-breadcrumb-desktop";
import CustomButton from "@/components/custom-button";
import CustomLabelInput from "@/components/custom-label-input";
import CustomSelectbox from "@/components/custom-selectbox";
import CustomUploader from "@/components/custom-uploader";
import { Label } from "@/components/ui/label";
import DesktopLayout from "@/layouts/desktop-layout";
import MobileLayout from "@/layouts/mobile-layout";
import { Form, router } from "@inertiajs/react";
import { useState } from "react";

export default function PartnerCreation() {
	const [logo, setLogo] = useState<File | undefined>(undefined);
	const [picPartnerContact, setPicPartnerContact] = useState("");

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

	return (
		<div className="pb-32">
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
				<div className="flex flex-col gap-8 px-[180px] py-10">
					<div className="w-[750px]">
						<CustomBreadcrumbDesktop
							text="Daftar Mitra"
							className="text-blue-process"
							href="/user?tab=mitra"
						/>
						<p className="font-quicksand text-2xl font-bold text-blue-ui-dark text-justify hyphens-auto break-words">
							Mitra Baru
						</p>
					</div>

					<Form
						className="space-y-8 px-6"
						action="/partner/create"
						method="post"
						transform={(data) => ({
							...data,
							partner_logo: logo,
							pic_phone_number: picPartnerContact,
							is_pic: false,
						})}
						onSuccess={() => {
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

								<div className="flex w-full gap-4">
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
								<div className="flex gap-4 pt-4 justify-center items-center">
									<CustomButton
										text="Batal"
										variant="secondary_ui"
										onClick={() => {
											setLogo(undefined);
											setPicPartnerContact("");
											router.visit("/user?tab=mitra");
										}}
										className="w-[230px] cursor-pointer"
									/>
									<CustomButton
										text="Simpan"
										variant="primary_ui"
										type="submit"
										className="w-[230px] cursor-pointer"
									/>
								</div>
							</>
						)}
					</Form>
				</div>
			</DesktopLayout>
		</div>
	);
}
