import CustomBreadcrumbDesktop from "@/components/custom-breadcrumb-desktop";
import CustomButton from "@/components/custom-button";
import CustomDatepicker from "@/components/custom-datepicker";
import CustomLabelInput from "@/components/custom-label-input";
import CustomSelectbox from "@/components/custom-selectbox";
import FormSection from "@/components/form-section";
import DesktopLayout from "@/layouts/desktop-layout";
import MobileLayout from "@/layouts/mobile-layout";
import { formatDate } from "@/lib/utils";
import type { UserForm } from "@/types";
import { useForm } from "@inertiajs/react";
import { useState } from "react";
import { toast } from "sonner";

export default function CreateStaff() {
	const [open, setOpen] = useState(false);

	const { data, setData, errors, post } = useForm<UserForm>({
		app_id: "",
		name: "",
		email: "",
		phone_number: "",
		occupation: "",
		gender: "",
		birthdate: undefined,
		role: "",
	});

	const submit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		post("/user/create", {
			preserveScroll: false,
			onSuccess: () => {
				setTimeout(() => {
					toast.success("Staff berhasil disimpan", {
						position: "top-center",
					});
				}, 500);
			},
		});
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
				<div className="flex flex-col gap-8 px-[180px] py-10">
					<div className="w-[750px]">
						<CustomBreadcrumbDesktop
							text="Daftar Staff"
							className="text-blue-process"
							href="/user"
						/>
						<p className="font-quicksand text-2xl font-bold text-blue-ui-dark text-justify hyphens-auto break-words">
							Tambah Staff
						</p>
					</div>

					<div className="space-y-10">
						<FormSection name="Profile" className="px-0" />

						<form className="space-y-10 px-8" onSubmit={submit}>
							<div className="grid grid-cols-2 gap-20">
								<CustomLabelInput
									labelID="name"
									inputID="name"
									labelName="Nama Lengkap"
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
									onChangeInput={(e) => setData("email", e.target.value)}
									className="pt-2"
								>
									{errors.email && (
										<p className="text-xs text-red-500">silahkan isi</p>
									)}
								</CustomLabelInput>
								<CustomSelectbox
									items={[
										{
											app_id: "approver",
											name: "Approver",
											type: "role-type",
										},
										{
											app_id: "inisiator_eksekutor",
											name: "Eksekutor + Inisiator",
											type: "role-type",
										},
										{
											app_id: "eksekutor",
											name: "Eksekutor",
											type: "role-type",
										},
										{
											app_id: "supervisor",
											name: "Supervisor",
											type: "role-type",
										},
									]}
									labelID="role"
									selectID="role"
									labelName="Peran"
									className="w-full"
									onValueChange={(e) => setData("role", e)}
								>
									{errors.role && (
										<p className="text-xs text-red-500">silahkan pilih</p>
									)}
								</CustomSelectbox>
							</div>
							<div className="grid grid-cols-2 gap-20">
								<CustomLabelInput
									labelID="phone_number"
									inputID="phone_number"
									labelName="No Ponsel"
									className="pt-2"
									onChangeInput={(e) => setData("phone_number", e.target.value)}
								>
									{errors.phone_number && (
										<p className="text-xs text-red-500">silahkan isi</p>
									)}
								</CustomLabelInput>
								<div className="flex gap-2">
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
											data.birthdate === undefined || null
												? "Pilih Tanggal"
												: formatDate(data.birthdate, {
														dateStyle: "short",
													})
										}
										selected={
											data.birthdate === undefined || null
												? new Date()
												: new Date(`${data.birthdate}Z`)
										}
										onSelect={(date) => {
											setOpen(false);
											setData("birthdate", date);
										}}
										month={
											data.birthdate === undefined || null
												? new Date()
												: new Date(`${data.birthdate}Z`)
										}
										onMonthChange={(date) => setData("birthdate", date)}
									>
										{errors.birthdate && (
											<p className="text-xs text-red-500">silahkan isi</p>
										)}
									</CustomDatepicker>
								</div>
							</div>

							<div className="float-right">
								<CustomButton
									variant={"primary_ui"}
									text="Simpan"
									className="w-fit cursor-pointer"
									type="submit"
								/>
							</div>
						</form>
					</div>
				</div>
			</DesktopLayout>
		</div>
	);
}
