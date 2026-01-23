import CustomCard from "@/components/custom-card";
import CustomFilter from "@/components/custom-filter";
import CustomTab from "@/components/custom-tab";
import CustomTabGroup from "@/components/custom-tab-group";
import CustomTag from "@/components/custom-tag";
import Search from "@/components/search";
import { useDebounce } from "@/hooks/use-debounce";
import DesktopLayout from "@/layouts/desktop-layout";
import MobileLayout from "@/layouts/mobile-layout";
import { formatDate } from "@/lib/utils";
import type { Activity, Payment, SharedInterface } from "@/types";
import { Link, router, usePage } from "@inertiajs/react";
import { useState } from "react";

export default function Activities() {
	const { activities, auth } = usePage<SharedInterface>().props;
	const user_roles = auth.user.roles[0].name;
	const page = usePage();
	const params = new URLSearchParams(page.url.split("?")[1]);
	const [tab, setTab] = useState(params.get("tab") ?? "kegiatan");
	const [filterName, setFilterName] = useState<string>("");
	const [searchQuery, setSearchQuery] = useState<string>("");

	const debounceSeach = useDebounce((query: string) => {
		router.get(
			`/activity?tab=${tab}`,
			{ search: query || undefined, filter: filterName || undefined },
			{ preserveState: true, preserveScroll: true },
		);
	}, 300);

	const getTagColor = (status: string) => {
		if (
			status === "Belum Dimulai" ||
			status === "Belum Lunas" ||
			status === "Terlambat"
		) {
			return "bg-smoke-gray text-soft-gray";
		}
		if (status === "Selesai" || status === "Lunas") {
			return "bg-lime-green text-white";
		}

		if (status === "Berlangsung") {
			return "bg-tight-blue text-white";
		}
	};

	const getLatesStatusActivity = (activity: Activity) => {
		return `/activity/${activity.app_id}`;
	};

	const getLatesStatusPayment = (payment: Payment) => {
		return `/activity/${payment?.app_id}?tab=pembayaran`;
	};

	const getDownloadURL = () => {
		if (tab === "kegiatan") {
			return "/download-activity";
		}
		return "/download-activity-payment";
	};

	return (
		<div>
			<MobileLayout>
				<div className="relative z-20 flex items-center justify-center lg:hidden">
					<div className="absolute inset-x-0 top-16 gap-4 space-y-10 pb-32">
						<div className="flex flex-col items-center justify-center space-y-4">
							<p className="font-quicksand text-2xl font-bold text-blue-ui-dark">
								Kegiatan
							</p>

							<Search
								defaultValue={searchQuery || ""}
								placeholder="Cari Kegiatan"
								className="my-auto w-[280px]"
								onChange={(e) => {
									setSearchQuery(e.target.value);
									debounceSeach(e.target.value);
								}}
							/>
						</div>

						{tab === "kegiatan" && (
							<div className="flex w-full flex-wrap justify-between px-5 mb-3">
								<div className="my-auto">
									<p className="text-left font-quicksand font-bold">Kegiatan</p>
								</div>
								<div className="flex gap-2">
									<CustomFilter
										placeholder="Semua Status"
										items={[
											{
												id: "Semua Status",
												value: "Semua Status",
												name: "Semua Status",
											},
											{
												id: "Belum Dimulai",
												value: "Belum Dimulai",
												name: "Belum Dimulai",
											},
											{
												id: "Berlangsung",
												value: "Berlangsung",
												name: "Berlangsung",
											},
											{
												id: "Terlambat",
												value: "Terlambat",
												name: "Terlambat",
											},
											{
												id: "Selesai",
												value: "Selesai",
												name: "Selesai",
											},
										]}
										onValueChange={(e) => {
											setFilterName(e);
											router.get(
												"/activity",
												{
													tab: tab,
													filter: e,
													search: searchQuery || undefined,
												},
												{
													preserveScroll: true,
													preserveState: true,
													replace: true,
												},
											);
										}}
									/>
									{user_roles === "approver" && (
										<a href="/download-activity" className="my-auto" download>
											<button type="button">
												<img
													src="/download-icon-black.svg"
													alt="Download Icon"
													className="h-4 w-4"
												/>
											</button>
										</a>
									)}
								</div>
							</div>
						)}
						{activities?.length === 0 && tab === "kegiatan" && (
							<div className="flex flex-col items-center justify-center gap-6 px-8 font-inter">
								<div>
									<img
										src="/empty-proposal.svg"
										alt="Empty Proposal"
										className="w-[243px]"
									/>
									<p className="text-center text-soft-gray">
										Belum ada pengajuan <br /> Kerja Sama
									</p>
								</div>
							</div>
						)}

						{activities.length > 0 && tab === "kegiatan" && (
							<div className="flex flex-col items-start gap-4 px-5">
								{activities.map((item) => {
									return (
										<Link
											key={item.activities.app_id}
											href={getLatesStatusActivity(item.activities)}
											className="w-full"
											prefetch="click"
										>
											<CustomCard className="w-full space-y-4 h-full">
												<div className="flex justify-between">
													<div>
														<p className="text-sm text-soft-gray">
															ID Kegiatan:
														</p>
														<p className="text-sm font-semibold">
															{item.activities.code}
														</p>
													</div>
													<div>
														<p className="text-sm text-soft-gray">Mulai:</p>
														<p className="text-sm font-semibold">
															{formatDate(item.activities.start_date, {
																dateStyle: "medium",
															})}
														</p>
													</div>
													<div>
														<p className="text-sm text-soft-gray">Selesai:</p>
														<p className="text-sm font-semibold">
															{formatDate(item.activities.end_date, {
																dateStyle: "medium",
															})}
														</p>
													</div>
												</div>
												<p className="text-lg font-medium text-meteorite line-clamp-2">
													{item.activities.name}
												</p>
												<CustomTag
													classNames={`uppercase py-2 px-[15px] w-fit text-center ${getTagColor(item.activities.status)}`}
												>
													<p className="text-xs font-semibold">
														{item.activities.status}
													</p>
												</CustomTag>
											</CustomCard>
										</Link>
									);
								})}
							</div>
						)}

						{tab === "pembayaran" && (
							<div className="flex w-full flex-wrap justify-between px-5 mb-3">
								<div className="my-auto">
									<p className="text-left font-quicksand font-bold">
										Pembayaran
									</p>
								</div>
								<div className="flex gap-2">
									<CustomFilter
										placeholder="Semua Status"
										items={[
											{
												id: "Semua Status",
												value: "Semua Status",
												name: "Semua Status",
											},
											{
												id: "Belum Lunas",
												value: "Belum Lunas",
												name: "Belum Lunas",
											},
											{
												id: "Lunas",
												value: "Lunas",
												name: "Lunas",
											},
										]}
										onValueChange={(e) => {
											setFilterName(e);
											router.get(
												"/activity",
												{
													tab: tab,
													filter: e,
													search: searchQuery || undefined,
												},
												{
													preserveScroll: true,
													preserveState: true,
													replace: true,
												},
											);
										}}
									/>

									{user_roles === "approver" && (
										<a
											href="/download-activity-payment"
											className="my-auto"
											download
										>
											<button type="button">
												<img
													src="/download-icon-black.svg"
													alt="Download Icon"
													className="h-4 w-4"
												/>
											</button>
										</a>
									)}
								</div>
							</div>
						)}

						{activities.length > 0 && tab === "pembayaran" && (
							<div className="flex flex-col items-start gap-4 px-5">
								{activities.map((item) => {
									if (item.payments !== null) {
										return (
											<Link
												key={item.payments?.app_id}
												href={getLatesStatusPayment(item.payments)}
												className="w-full"
												prefetch="click"
											>
												<CustomCard className="w-full space-y-4 h-full">
													<div className="grid grid-cols-2 gap-2">
														<div>
															<p className="text-sm text-soft-gray">
																ID Kegiatan:
															</p>
															<p className="text-sm font-semibold">
																{item.payments?.code}
															</p>
														</div>
														<div>
															<p className="text-sm text-soft-gray">Mitra:</p>
															<p className="text-sm font-semibold">
																{item.payments?.partner_name}
															</p>
														</div>
													</div>
													<p className="text-lg font-medium text-meteorite line-clamp-2">
														{item.payments?.name}
													</p>
													<div className="flex justify-between">
														<div className="space-y-2">
															<p className="text-sm text-soft-gray">Termin</p>
															<div className="flex gap-3">
																{item.payments?.number_of_terms?.map((term) => {
																	return (
																		<div
																			key={term.app_id}
																			className={`py-1.5 px-[15px] rounded-[40px] flex gap-2
                                                                            ${term.status === "Lunas" ? "bg-complete-green text-dallas-green" : "bg-gray-smoke text-black-pending"}`}
																		>
																			<p className="text-sm font-semibold font-inter my-auto">
																				{term.num_index}
																			</p>
																			{term.status === "Lunas" && (
																				<img
																					src="/complete-check.svg"
																					alt="Complete Check Icon"
																					className="h-4 w-4"
																				/>
																			)}
																		</div>
																	);
																})}
															</div>
														</div>
														<div className="space-y-2">
															<div>
																<p className="text-sm t">
																	<span className="text-soft-gray">
																		Jatuh Tempo:
																	</span>{" "}
																	<span className="font-semibold">
																		{item.payments?.due_date === null
																			? "-"
																			: formatDate(item.payments?.due_date, {
																					dateStyle: "short",
																				})}
																	</span>
																</p>
															</div>
															<div className="flex justify-end">
																<CustomTag
																	classNames={`uppercase py-2 px-[15px] w-[130px] text-center ${getTagColor(item.payments?.status)}`}
																>
																	<p className="text-xs font-semibold">
																		{item.payments?.status}
																	</p>
																</CustomTag>
															</div>
														</div>
													</div>
												</CustomCard>
											</Link>
										);
									}
								})}
							</div>
						)}

						<CustomTabGroup
							tabs={[
								{
									id: "kegiatan",
									value: "kegiatan",
									name: "Kegiatan",
								},
								{
									id: "pembayaran",
									value: "pembayaran",
									name: "Pembayaran",
								},
							]}
							defaultValue={tab as string}
							onValueChange={(e) => {
								setFilterName("");
								setSearchQuery("");
								setTab(e);
							}}
						/>
					</div>
				</div>
			</MobileLayout>
			<DesktopLayout>
				<div className="space-y-10 overflow-auto px-[190px] pt-10 pb-56">
					<p className="font-quicksand text-2xl font-bold text-blue-ui-dark">
						Kegiatan
					</p>

					<div className="flex justify-between">
						<div className="flex w-full gap-16">
							<Search
								defaultValue={searchQuery || ""}
								placeholder="Cari Kegiatan"
								className="my-auto w-[280px]"
								onChange={(e) => {
									setSearchQuery(e.target.value);
									debounceSeach(e.target.value);
								}}
							/>
							<CustomTab
								tabs={[
									{
										id: "kegiatan",
										value: "kegiatan",
										name: "Kegiatan",
									},
									{
										id: "pembayaran",
										value: "pembayaran",
										name: "Pembayaran",
									},
								]}
								defaultValue={tab as string}
								onValueChange={(e) => {
									setFilterName("");
									setSearchQuery("");
									setTab(e);
									router.get(
										"/activity",
										{ tab: e },
										{
											preserveScroll: true,
											preserveState: true,
										},
									);
								}}
								className="w-full"
								classNameTrigger="cursor-pointer"
							/>

							<div className="flex gap-4 w-full justify-end">
								{tab === "kegiatan" && (
									<CustomFilter
										placeholder="Semua Status"
										items={[
											{
												id: "Semua Status",
												value: "Semua Status",
												name: "Semua Status",
											},
											{
												id: "Belum Dimulai",
												value: "Belum Dimulai",
												name: "Belum Dimulai",
											},
											{
												id: "Berlangsung",
												value: "Berlangsung",
												name: "Berlangsung",
											},
											{
												id: "Terlambat",
												value: "Terlambat",
												name: "Terlambat",
											},
											{
												id: "Selesai",
												value: "Selesai",
												name: "Selesai",
											},
										]}
										className="my-auto w-1/2"
										onValueChange={(e) => {
											setFilterName(e);
											router.get(
												"/activity/",
												{
													tab: tab,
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

								{tab === "pembayaran" && (
									<CustomFilter
										placeholder="Semua Status"
										items={[
											{
												id: "Semua Status",
												value: "Semua Status",
												name: "Semua Status",
											},
											{
												id: "Belum Lunas",
												value: "Belum Lunas",
												name: "Belum Lunas",
											},
											{
												id: "Lunas",
												value: "Lunas",
												name: "Lunas",
											},
										]}
										className="my-auto w-1/2"
										onValueChange={(e) => {
											setFilterName(e);
											router.get(
												"/activity/",
												{
													tab: tab,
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

								{user_roles === "approver" && (
									<a href={getDownloadURL()} className="my-auto">
										<button
											type="button"
											className="text-sm flex gap-2 cursor-pointer bg-blue-ui-lite py-2 px-5 rounded-[136px]"
										>
											<img
												src="/download-icon-black.svg"
												alt="Download Icon"
												className="h-4 w-4"
											/>
											<span className="text-slate-divide-900">Download</span>
										</button>
									</a>
								)}
							</div>
						</div>
					</div>

					{tab === "kegiatan" && (
						<div className="grid grid-cols-2 gap-[15px]">
							{activities?.map((item) => {
								return (
									<Link
										key={item.activities.app_id}
										href={getLatesStatusActivity(item.activities)}
										className="w-full"
										prefetch="click"
									>
										<CustomCard className="w-full space-y-4 bg-transparent h-full">
											<div className="flex justify-between font-inter">
												<div>
													<p className="text-sm text-soft-gray">ID Kegiatan:</p>
													<p className="text-sm text-soft-gray font-semibold">
														{item.activities.code}
													</p>
												</div>
												<div>
													<p className="text-sm text-soft-gray">Mulai:</p>
													<p className="text-sm text-soft-gray font-semibold">
														{formatDate(item.activities.start_date, {
															dateStyle: "medium",
														})}
													</p>
												</div>
												<div>
													<p className="text-sm text-soft-gray">Selesai:</p>
													<p className="text-sm text-soft-gray font-semibold">
														{formatDate(item.activities.end_date, {
															dateStyle: "medium",
														})}
													</p>
												</div>
											</div>
											<p className="text-lg font-medium text-meteorite line-clamp-2">
												{item.activities.name}
											</p>
											<CustomTag
												classNames={`uppercase py-2 px-[15px] w-fit text-center ${getTagColor(item.activities.status)}`}
											>
												<p className="text-xs font-semibold">
													{item.activities.status}
												</p>
											</CustomTag>
										</CustomCard>
									</Link>
								);
							})}
						</div>
					)}

					{tab === "pembayaran" && (
						<div className="grid grid-cols-2 gap-[15px]">
							{activities?.map((item) => {
								if (item.payments !== null) {
									return (
										<Link
											key={item.payments?.app_id}
											href={getLatesStatusPayment(item.payments)}
											className="w-full"
											prefetch="click"
										>
											<CustomCard className="w-full space-y-4 bg-transparent h-full">
												<div className="flex gap-20">
													<div>
														<p className="text-sm text-soft-gray">
															ID Kegiatan:
														</p>
														<p className="text-sm text-soft-gray font-semibold">
															{item.payments?.code}
														</p>
													</div>
													<div>
														<p className="text-sm text-soft-gray">Mitra:</p>
														<p className="text-sm text-soft-gray font-semibold">
															{item.payments?.partner_name}
														</p>
													</div>
												</div>
												<p className="text-lg font-medium text-meteorite line-clamp-2">
													{item.payments?.name}
												</p>
												<div className="flex justify-between">
													<div className="space-y-2">
														<p className="text-sm text-soft-gray">Termin</p>
														<div className="flex gap-3">
															{item.payments?.number_of_terms?.map((term) => {
																return (
																	<div
																		key={term.app_id}
																		className={`py-1.5 px-[15px] rounded-[40px] flex gap-2
                                                                            ${term.status === "Lunas" ? "bg-complete-green text-dallas-green" : "bg-gray-smoke text-black-pending"}`}
																	>
																		<p className="text-sm font-semibold font-inter my-auto">
																			{term.num_index}
																		</p>
																		{term.status === "Lunas" && (
																			<img
																				src="/complete-check.svg"
																				alt="Complete Check Icon"
																				className="h-4 w-4"
																			/>
																		)}
																	</div>
																);
															})}
														</div>
													</div>
													<div className="space-y-2">
														<div>
															<p className="text-sm t">
																<span className="text-soft-gray">
																	Jatuh Tempo:
																</span>{" "}
																<span className="font-semibold">
																	{item.payments?.due_date === null
																		? "-"
																		: formatDate(item.payments?.due_date, {
																				dateStyle: "short",
																			})}
																</span>
															</p>
														</div>
														<div className="flex justify-end">
															<CustomTag
																classNames={`uppercase py-2 px-[15px] w-[130px] text-center ${getTagColor(item.payments?.status)}`}
															>
																<p className="text-xs font-semibold">
																	{item.payments?.status}
																</p>
															</CustomTag>
														</div>
													</div>
												</div>
											</CustomCard>
										</Link>
									);
								}
							})}
						</div>
					)}
				</div>
			</DesktopLayout>
		</div>
	);
}
