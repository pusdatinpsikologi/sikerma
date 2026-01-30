import CustomBreadcrumbDesktop from "@/components/custom-breadcrumb-desktop";
import CustomButton from "@/components/custom-button";
import CustomDatepicker from "@/components/custom-datepicker";
import CustomLabelInput from "@/components/custom-label-input";
import CustomSelectbox from "@/components/custom-selectbox";
import FormSection from "@/components/form-section";
import DesktopLayout from "@/layouts/desktop-layout";
import MobileLayout from "@/layouts/mobile-layout";
import { formatDate } from "@/lib/utils";
import type { SharedInterface, UserForm } from "@/types";
import { useForm, usePage } from "@inertiajs/react";
import { useState } from "react";
import { toast } from "sonner";

export default function ActorDetail() {
	const { user_detail } = usePage<SharedInterface>().props;
	const [open, setOpen] = useState(false);

	const { data, setData, errors, put } = useForm<UserForm>({
		app_id: user_detail.app_id,
		name: user_detail.name,
		email: user_detail.email,
		phone_number: user_detail.phone_number,
		occupation: user_detail.occupation,
		gender: user_detail.gender,
		birthdate: user_detail.birthdate,
		role: user_detail.role,
	});

	const submit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		put("/user/{id}", {
			preserveScroll: false,
			onSuccess: () => {
				toast.success("Profil berhasil diupdate", {
					position: "top-center",
				});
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
							{user_detail.name}
						</p>
					</div>

					<div className="space-y-10">
						<FormSection name="Profile" useAnotherElement className="px-0">
							<div className="my-auto text-sm">
								<span className="text-soft-gray">ID User: </span>{" "}
								<span className="font-semibold">{user_detail.code}</span>
							</div>
						</FormSection>

						<form className="space-y-10 px-8" onSubmit={submit}>
							<div className="grid grid-cols-2 gap-20">
								<CustomLabelInput
									labelID="name"
									inputID="name"
									labelName="Nama Lengkap"
									defaultValue={user_detail.name}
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
									defaultValue={user_detail.occupation}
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
									className="pt-2"
									defaultValue={user_detail.email}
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
											app_id: "eksekutor",
											name: "Eksekutor",
											type: "role-type",
										},
									]}
									labelID="role"
									selectID="role"
									labelName="Peran"
									defaultValue={user_detail.role}
									className="w-full"
									onValueChange={(e) => setData("role", e)}
								/>
							</div>
							<div className="grid grid-cols-2 gap-20">
								<CustomLabelInput
									labelID="phone_number"
									inputID="phone_number"
									labelName="No Ponsel"
									className="pt-2"
									defaultValue={user_detail.phone_number}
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
										defaultValue={user_detail.gender}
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
								</div>
							</div>

							<div className="float-right">
								<CustomButton
									variant={"primary_ui"}
									text="Update"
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
