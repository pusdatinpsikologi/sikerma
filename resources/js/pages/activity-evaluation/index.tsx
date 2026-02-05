import CustomButton from "@/components/custom-button";
import CustomCard from "@/components/custom-card";
import CustomFilter from "@/components/custom-filter";
import CustomTab from "@/components/custom-tab";
import CustomTag from "@/components/custom-tag";
import Search from "@/components/search";
import { useDebounce } from "@/hooks/use-debounce";
import DesktopLayout from "@/layouts/desktop-layout";
import MobileLayout from "@/layouts/mobile-layout";
import { formatDate, getRatingText, getTagColorByRating } from "@/lib/utils";
import type { SharedInterface } from "@/types";
import { Link, router, usePage } from "@inertiajs/react";
import { useState } from "react";

export default function ActivityEvaluation() {
	const { activity_evaluations, activityTab, auth } =
		usePage<SharedInterface>().props;

	const user_roles = auth.user.roles[0].name;
	const [filterName, setFilterName] = useState<string>("");
	const [searchQuery, setSearchQuery] = useState<string>("");

	const debounceSeach = useDebounce((query: string) => {
		router.get(
			`/activity-evaluation?tab=${activityTab}`,
			{ search: query || undefined, filter: filterName || undefined },
			{ preserveState: true, preserveScroll: true },
		);
	}, 300);

	const getDownloadURL = () => {
		if (activityTab === "hasil") {
			return "/download-activity-evaluation";
		}
		return "/download-proposal";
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
						<div>Evaluasi</div>
					</div>
				</div>
			</MobileLayout>
			<DesktopLayout>
				<div className="space-y-10 overflow-auto px-[190px] pt-10 pb-56">
					<p className="font-quicksand text-2xl font-bold text-blue-ui-dark">
						Evaluasi
					</p>
					<div className="flex justify-between">
						<div className="flex w-full gap-16">
							<Search
								defaultValue={searchQuery}
								placeholder="Cari Evaluasi"
								className="my-auto w-[280px]"
								onChange={(e) => {
									setSearchQuery(e.target.value);
									debounceSeach(e.target.value);
								}}
							/>
							<CustomTab
								tabs={[
									{
										id: "evaluasi",
										value: "evaluasi",
										name: "Evaluasi",
									},
									{
										id: "hasil",
										value: "hasil",
										name: "Hasil",
									},
								]}
								defaultValue={activityTab}
								onValueChange={(e) => {
									setFilterName("");
									setSearchQuery("");
									router.get(
										"/activity-evaluation",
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
								{activityTab === "evaluasi" && (
									<CustomFilter
										placeholder="Semua Kerjasama"
										items={[
											{
												id: "Akademik",
												value: "Akademik",
												name: "Akademik",
											},
											{
												id: "Non Akademik",
												value: "Non Akademik",
												name: "Non Akademik",
											},
											{
												id: "Semua kerjasama",
												value: "Semua kerjasama",
												name: "Semua kerjasama",
											},
										]}
										className="my-auto w-1/2"
										onValueChange={(e) => {
											setFilterName(e);
											router.get(
												"/activity-evaluation",
												{
													tab: activityTab,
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
								)}

								{activityTab === "hasil" && (
									<CustomFilter
										placeholder="Semua Kerjasama"
										items={[
											{
												id: "Akademik",
												value: "Akademik",
												name: "Akademik",
											},
											{
												id: "Non Akademik",
												value: "Non Akademik",
												name: "Non Akademik",
											},
											{
												id: "Semua kerjasama",
												value: "Semua kerjasama",
												name: "Semua kerjasama",
											},
										]}
										className="my-auto w-1/2"
										onValueChange={(e) => {
											setFilterName(e);
											router.get(
												"/activity-evaluation",
												{
													tab: activityTab,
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
								)}

								{user_roles === "approver" && activityTab === "hasil" && (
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

					{/* ======================================= EVALUATION CARD ======================================= */}
					{activityTab === "evaluasi" && (
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[15px] items-stretch">
							{activity_evaluations.length > 0 &&
								activity_evaluations.map((activity) => (
									<div className="flex flex-col h-full" key={activity.app_id}>
										<CustomCard
											key={activity.app_id}
											className="font-inter w-full flex flex-col h-full"
										>
											<p className="text-lg font-medium text-meteorite capitalize line-clamp-2 mb-5">
												{activity.name}
											</p>

											<div className="rounded-[15px] bg-blue-light px-[15px] py-2.5 mb-5 flex-1 flex flex-col">
												<div className="space-y-3 flex-1">
													<div>
														<p className="text-sm text-soft-gray">
															ID Kegiatan:
														</p>
														<p className="text-sm font-semibold">
															{activity.code}
														</p>
													</div>
													<div className="grid grid-cols-2 gap-x-4">
														<div>
															<p className="text-sm text-soft-gray">
																Area Kerja sama:
															</p>
															<p className="text-sm font-semibold break-words">
																{activity.cooperation_area}
															</p>
														</div>
														<div>
															<p className="text-sm text-soft-gray">
																Aktifitas:
															</p>
															<p className="text-sm font-semibold break-words">
																{activity.cooperation_activity}
															</p>
														</div>
													</div>
													<div className="grid grid-cols-2 gap-x-4">
														<div>
															<p className="text-sm text-soft-gray">Mitra:</p>
															<p className="text-sm font-semibold break-words">
																{activity.partner_name}
															</p>
														</div>
														<div>
															<p className="text-sm text-soft-gray">
																Pelaksana:
															</p>
															<p className="text-sm font-semibold break-words">
																{activity.pic_name}
															</p>
														</div>
													</div>
													<div className="grid grid-cols-2 gap-x-4">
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
												</div>
											</div>

											<div>
												<CustomButton
													className="w-fit float-right"
													text="Evaluasi"
													variant={"outline_ui"}
													disabled={user_roles.includes("supervisor")}
													onClick={() =>
														router.visit(
															`/activity-evaluation/${activity.app_id}`,
														)
													}
												/>
											</div>
										</CustomCard>
									</div>
								))}
						</div>
					)}

					{activityTab === "hasil" && (
						<div className="grid grid-cols-3 gap-[15px]">
							{activity_evaluations.length > 0 &&
								activity_evaluations.map((activity) => (
									<CustomCard
										key={activity.app_id}
										className="space-y-5 font-inter"
									>
										<p className="text-lg font-medium text-meteorite capitalize line-clamp-2">
											{activity.name}
										</p>

										<div className="space-y-3">
											<div>
												<Link
													href={`/activity-evaluation/${activity.app_id}/eval`}
												>
													<CustomTag
														classNames={`uppercase flex justify-between pr-[15px] ${getTagColorByRating(
															activity.result,
														)}`}
													>
														<div>
															<p className="text-xs font-semibold">
																{getRatingText(activity.result)}
															</p>
														</div>
														<div className="flex gap-2">
															<img
																src="/white-star.svg"
																alt="White Star Icon"
																className="h-4 w-4"
															/>
															<p className="text-xs font-semibold">
																{activity.result}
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
												</Link>
											</div>
											<CustomCard className="space-y-3 rounded-[15px] bg-blue-light px-[15px] py-2.5 shadow-none">
												<div>
													<p className="text-sm text-soft-gray">ID Kegiatan:</p>
													<p className="text-sm font-semibold">
														{activity.code}
													</p>
												</div>
												<div className="grid grid-cols-2">
													<div>
														<p className="text-sm text-soft-gray">Mitra:</p>
														<p className="text-sm font-semibold">
															{activity.partner_name}
														</p>
													</div>
													<div>
														<p className="text-sm text-soft-gray">Pelaksana:</p>
														<p className="text-sm font-semibold">
															{activity.pic_name}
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
										</div>
									</CustomCard>
								))}
						</div>
					)}

					{/* ======================================= EVALUATION RESULT CARD ======================================= */}
				</div>
			</DesktopLayout>
		</div>
	);
}
