import CustomButton from "@/components/custom-button";
import CustomCard from "@/components/custom-card";
import CustomFilter from "@/components/custom-filter";
import CustomTab from "@/components/custom-tab";
import CustomTag from "@/components/custom-tag";
import Search from "@/components/search";
import { useDebounce } from "@/hooks/use-debounce";
import DesktopLayout from "@/layouts/desktop-layout";
import MobileLayout from "@/layouts/mobile-layout";
import type { SharedInterface } from "@/types";
import { Link, router, usePage } from "@inertiajs/react";
import CustomPagination from "@/components/custom-pagination";
import { Check } from "lucide-react";
import { useState } from "react";
import { getRatingText, getTagColorByRating } from "@/lib/utils";

export default function Actor() {
	const { users, userTab, auth } = usePage<SharedInterface>().props;
	const user_role = auth.user.roles[0].name;
	const [selected, setSelected] = useState("");
	const [filterName, setFilterName] = useState("");
	const [searchQuery, setSearchQuery] = useState("");

	const debounceSeach = useDebounce((query: string) => {
		router.get(
			`/user?tab=${userTab}`,
			{ search: query || undefined, filter: filterName || undefined },
			{ preserveState: true, preserveScroll: true },
		);
	}, 300);

	const getCurrentPage = (page: number) => {
		router.get(
			`/user?tab=${userTab}`,
			{ page: page },
			{ preserveState: true, preserveScroll: true },
		);
	};

	const filterPartner = (category: string) => {
		router.get(
			`/user?tab=${userTab}`,
			{ filter: category || undefined, search: searchQuery || undefined },
			{ preserveState: true, preserveScroll: true },
		);
	};

	const getPlaceholder = (tab: string) => {
		switch (tab) {
			case "staff":
				return "Cari Staff";
			case "mitra":
				return "Cari Mitra";
			case "civitas":
				return "Cari Civitas";
			default:
				return "Cari Staff";
		}
	};

	const getTabBasedOnRole = () => {
		if (user_role === "approver" || user_role === "supervisor") {
			return [
				{
					id: "mitra",
					value: "mitra",
					name: "Mitra",
				},
			];
		}
		return [
			{
				id: "staff",
				value: "staff",
				name: "Staff",
			},
			{
				id: "mitra",
				value: "mitra",
				name: "Mitra",
			},
			{
				id: "civitas",
				value: "civitas",
				name: "Civitas",
			},
		];
	};

	return (
		<div>
			<MobileLayout>
				<div className="absolute inset-x-0 top-20 flex items-center justify-center lg:hidden">
					<div className="flex flex-col gap-10">
						<div>
							<img
								src="/sikerma-logo-colorful.svg"
								alt="Sikerma Logo"
								className="w-32"
							/>
						</div>
						<div>Pengguna</div>
					</div>
				</div>
			</MobileLayout>
			<DesktopLayout>
				<div className="space-y-10 overflow-auto px-[190px] pt-10 pb-56">
					<p className="font-quicksand text-2xl font-bold text-blue-ui-dark">
						Pengguna
					</p>
					<div className="grid grid-cols-3 gap-x-16">
						<Search
							defaultValue={searchQuery}
							placeholder={getPlaceholder(userTab)}
							className="my-auto w-[280px]"
							onChange={(e) => {
								setSearchQuery(e.target.value);
								debounceSeach(e.target.value);
							}}
						/>
						<div className="w-full">
							<CustomTab
								tabs={getTabBasedOnRole()}
								defaultValue={userTab}
								onValueChange={(e) => {
									setFilterName("");
									setSearchQuery("");
									setSelected("");
									router.get(
										"/user",
										{ tab: e },
										{
											preserveScroll: true,
											preserveState: true,
										},
									);
								}}
								classNameTrigger="cursor-pointer"
							/>
						</div>
						{userTab !== "mitra" && (
							<CustomFilter
								placeholder="Semua Peran"
								items={[
									{
										id: "inisiator_eksekutor",
										value: "inisiator_eksekutor",
										name: "Inisiator",
									},
									{
										id: "eksekutor",
										value: "eksekutor",
										name: "Eksekutor",
									},
									{
										id: "approver",
										value: "approver",
										name: "Approver",
									},
									{
										id: "supervisor",
										value: "supervisor",
										name: "Supervisor",
									},
									{
										id: "admin",
										value: "admin",
										name: "Admin",
									},
									{
										id: "semua peran",
										value: "semua peran",
										name: "Semua Peran",
									},
								]}
								className="my-auto w-full flex justify-end gap-4"
								onValueChange={(e) => {
									setFilterName(e);
									router.get(
										"/user",
										{
											tab: userTab,
											filter: e,
											search: searchQuery || undefined,
										},
										{
											preserveScroll: true,
											preserveState: true,
										},
									);
								}}
							/>
						)}
						{userTab === "mitra" && (
							<div className="flex items-center gap-4 w-full justify-end">
								<div className="flex gap-2">
									<div className="flex items-center gap-3">
										<button
											type="button"
											onClick={() => {
												setSelected("");
												filterPartner("");
												setFilterName("");
											}}
											className="w-[23px] h-6 rounded-full bg-mist-grey flex items-center justify-center relative cursor-pointer"
										>
											{selected === "" && (
												<Check className="w-3 h-3 text-white stroke-[3]" />
											)}
										</button>
									</div>
									<div className="flex items-center gap-3">
										<button
											type="button"
											onClick={() => {
												setSelected("Sangat Baik");
												filterPartner("Sangat Baik");
												setFilterName("Sangat Baik");
											}}
											className="w-[23px] h-6 rounded-full bg-lime-green flex items-center justify-center relative cursor-pointer"
										>
											{selected === "Sangat Baik" && (
												<Check className="w-3 h-3 text-white stroke-[3]" />
											)}
										</button>
									</div>
									<div className="flex items-center gap-3">
										<button
											type="button"
											onClick={() => {
												setSelected("Baik");
												filterPartner("Baik");
												setFilterName("Baik");
											}}
											className="w-[23px] h-6 rounded-full bg-blue-ui flex items-center justify-center relative cursor-pointer"
										>
											{selected === "Baik" && (
												<Check className="w-3 h-3 text-white stroke-[3]" />
											)}
										</button>
									</div>
									<div className="flex items-center gap-3">
										<button
											type="button"
											onClick={() => {
												setSelected("Cukup");
												filterPartner("Cukup");
												setFilterName("Cukup");
											}}
											className="w-[23px] h-6 rounded-full bg-golden-yellow flex items-center justify-center relative cursor-pointer"
										>
											{selected === "Cukup" && (
												<Check className="w-3 h-3 text-white stroke-[3]" />
											)}
										</button>
									</div>
									<div className="flex items-center gap-3">
										<button
											type="button"
											onClick={() => {
												setSelected("Kurang Baik");
												filterPartner("Kurang Baik");
												setFilterName("Kurang Baik");
											}}
											className="w-[23px] h-6 rounded-full bg-yellow-ui flex items-center justify-center relative cursor-pointer"
										>
											{selected === "Kurang Baik" && (
												<Check className="w-3 h-3 text-white stroke-[3]" />
											)}
										</button>
									</div>
									<div className="flex items-center gap-3">
										<button
											type="button"
											onClick={() => {
												setSelected("Sangat Kurang");
												filterPartner("Sangat Kurang");
												setFilterName("Sangat Kurang");
											}}
											className="w-[23px] h-6 rounded-full bg-warm-red-hover flex items-center justify-center relative cursor-pointer"
										>
											{selected === "Sangat Kurang" && (
												<Check className="w-3 h-3 text-white stroke-[3]" />
											)}
										</button>
									</div>
								</div>
								<CustomButton
									type="button"
									variant={"outline_ui"}
									text="Tambah Mitra"
									disabled={user_role === "supervisor"}
									onClick={() => router.visit("/partner/create")}
									className="w-fit border-blue-ui bg-blue-light text-blue-process cursor-pointer"
								/>
							</div>
						)}
					</div>

					{/* ======================================= STAFF TABLE ======================================= */}
					<div
						className={`${userTab === "staff" ? "block space-y-4" : "hidden"}`}
					>
						<div className="w-full overflow-x-auto">
							<table className="w-full table-fixed border-separate border-spacing-1 border-0 border-gray-400">
								<thead className="text-left">
									<tr>
										<th className="w-[15%] border-2 border-x-0 border-t-0 border-b-blue-ui px-5 py-1 text-left">
											ID User
										</th>
										<th className="w-[25%] border-2 border-x-0 border-t-0 border-b-blue-ui px-5 py-1">
											Nama Staff
										</th>
										<th className="w-[26%] border-2 border-x-0 border-t-0 border-b-blue-ui px-5 py-1">
											Email
										</th>
										<th className="w-[15%] border-2 border-x-0 border-t-0 border-b-blue-ui px-5 py-1">
											No HP
										</th>
										<th className="w-[15%] border-2 border-x-0 border-t-0 border-b-blue-ui px-5 py-1">
											Jabatan
										</th>
										<th className="w-[15%] border-2 border-x-0 border-t-0 border-b-blue-ui px-5 py-1">
											Peran
										</th>
									</tr>
								</thead>
								<tbody>
									{users.data.map((user) => (
										<tr key={user.app_id}>
											<td className="w-[10%] border border-x-0 border-t-0 border-grey-bone p-4">
												{user.code}
											</td>
											<td className="w-[25%] border border-x-0 border-t-0 border-grey-bone p-4 truncate">
												{user.name}
											</td>
											<td className="w-[26%] border border-x-0 border-t-0 border-grey-bone p-4 truncate">
												{user.email}
											</td>
											<td className="w-[15%] border border-x-0 border-t-0 border-grey-bone p-4">
												{user.phone_number}
											</td>
											<td className="w-[15%] border border-x-0 border-t-0 border-grey-bone p-4 truncate">
												{user.occupation}
											</td>
											<td className="w-[15%] border border-x-0 border-t-0 border-grey-bone p-4">
												<Link href={`/user/${user.app_id}`} prefetch="click">
													<div className="flex justify-between">
														{user.role}
														<img
															src="/edit-icon.svg"
															alt="Edit Icon"
															className="my-auto h-3.5 w-3.5"
														/>
													</div>
												</Link>
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
						<div className="flex justify-between">
							{userTab === "staff" && (
								<CustomButton
									type="button"
									variant={"outline_ui"}
									text="Tambah Staff"
									className="w-fit border-blue-ui bg-blue-light text-blue-process cursor-pointer"
									onClick={() => router.visit("/user/create")}
								/>
							)}
							<CustomPagination
								pageSize={users.item_per_page}
								currentPage={users.current_page}
								onPageChange={(e) => getCurrentPage(e)}
								totalItems={users.total}
							/>
						</div>
					</div>

					{/* ======================================= PARTNER CARD ======================================= */}
					<div
						className={`${userTab === "mitra" ? "block space-y-4" : "hidden"}`}
					>
						<div className="grid grid-cols-4 gap-x-12 gap-y-4">
							{users.data.map((partner) => (
								<Link
									href={`/user/partner/${partner.app_id}`}
									key={partner.app_id}
									prefetch="click"
								>
									<CustomCard className="w-[259px] space-y-5 font-inter h-full">
										<div className="float-right">
											<CustomTag classNames="bg-gray-dark w-fit py-[4px] px-[10px]">
												<p className="text-center text-xs font-semibold text-black">
													{partner.code}
												</p>
											</CustomTag>
										</div>
										<div>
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
										<div className="flex gap-2">
											<p className="font-medium">{partner.name} </p>
											{partner.is_verified && (
												<img
													src="/verified.svg"
													alt="Verified icon"
													width="17px"
													height="17px"
												/>
											)}
											{!partner.is_verified && (
												<img
													src="/not_verified.svg"
													alt="Verified icon"
													width="17px"
													height="17px"
												/>
											)}
										</div>

										<div className="space-y-2.5 rounded-[15px] bg-blue-light px-[15px] py-2.5">
											<CustomTag
												classNames={`uppercase flex justify-between pr-[15px] ${getTagColorByRating(
													partner.rating,
												)}`}
											>
												<div>
													<p className="text-xs font-semibold">
														{getRatingText(partner.rating)}
													</p>
												</div>
												<div className="flex gap-2">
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
											<div className="grid grid-cols-2 space-y-2">
												<div className="flex flex-col">
													<p className="text-sm text-soft-gray">Jenis:</p>
													<p className="text-sm font-semibold truncate">
														{partner.category}
													</p>
												</div>
												<div className="flex flex-col">
													<p className="text-sm text-soft-gray">Kegiatan:</p>
													<p className="text-sm font-semibold">
														{partner.activity_amount}
													</p>
												</div>
											</div>
											<div className="flex flex-col">
												<p className="text-sm text-soft-gray">Alamat:</p>
												<p className="text-sm text-black truncate">
													{partner.address}
												</p>
											</div>
										</div>
									</CustomCard>
								</Link>
							))}
						</div>
						<div className="flex justify-end">
							<CustomPagination
								pageSize={users.item_per_page}
								currentPage={users.current_page}
								onPageChange={(e) => getCurrentPage(e)}
								totalItems={users.total}
							/>
						</div>
					</div>

					{/* ======================================= CIVITAS TABLE ======================================= */}
					<div
						className={`${userTab === "civitas" ? "block space-y-4" : "hidden"}`}
					>
						<div className="w-full overflow-x-auto">
							<table className="w-full table-fixed border-separate border-spacing-1 border-0 border-gray-400">
								<thead className="text-left">
									<tr>
										<th className="w-[15%] border-2 border-x-0 border-t-0 border-b-blue-ui px-5 py-1 text-left">
											ID User
										</th>
										<th className="w-[25%] border-2 border-x-0 border-t-0 border-b-blue-ui px-5 py-1">
											Nama Staff
										</th>
										<th className="w-[26%] border-2 border-x-0 border-t-0 border-b-blue-ui px-5 py-1">
											Email
										</th>
										<th className="w-[15%] border-2 border-x-0 border-t-0 border-b-blue-ui px-5 py-1">
											No HP
										</th>
										<th className="w-[15%] border-2 border-x-0 border-t-0 border-b-blue-ui px-5 py-1">
											Jabatan
										</th>
									</tr>
								</thead>
								<tbody>
									{users.data.map((user) => (
										<tr key={user.app_id}>
											<td className="w-[10%] border border-x-0 border-t-0 border-grey-bone p-4">
												{user.code}
											</td>
											<td className="w-[25%] border border-x-0 border-t-0 border-grey-bone p-4 truncate">
												{user.name}
											</td>
											<td className="w-[26%] border border-x-0 border-t-0 border-grey-bone p-4 truncate">
												{user.email}
											</td>
											<td className="w-[15%] border border-x-0 border-t-0 border-grey-bone p-4">
												{user.phone_number}
											</td>
											<td className="w-[15%] border border-x-0 border-t-0 border-grey-bone p-4 truncate">
												{user.occupation}
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>

						<div className="justify-end flex">
							<CustomPagination
								currentPage={users.current_page}
								pageSize={users.item_per_page}
								onPageChange={(e) => getCurrentPage(e)}
								totalItems={users.total}
							/>
						</div>
					</div>
				</div>
			</DesktopLayout>
		</div>
	);
}
