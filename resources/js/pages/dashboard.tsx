import BarChartComponent from "@/components/bar-chart";
import CustomCard from "@/components/custom-card";
import DesktopLayout from "@/layouts/desktop-layout";
import MobileLayout from "@/layouts/mobile-layout";
import { formatCurrency } from "@/lib/utils";
import type { SharedInterface } from "@/types";
import { Link, router, usePage } from "@inertiajs/react";
import { formatDate } from "@/lib/utils";
import PieChart from "@/components/pie-chart";
import Search from "@/components/search";
import { useDebounce } from "@/hooks/use-debounce";
import CustomTag from "@/components/custom-tag";

export default function Dashboard() {
	const { auth, dashboard, proposal_submissions, activity_for_dashboard } =
		usePage<SharedInterface>().props;

	const debounceSeach = useDebounce((query: string) => {
		router.get(
			"/",
			{ search: query || undefined },
			{ preserveState: true, preserveScroll: true, replace: true },
		);
	}, 300);

	const getTagColorForProposal = (status: string) => {
		if (status === "Disetujui") {
			return "bg-lime-green";
		}
		if (status === "Menunggu Persetujuan" || status === "Revisi") {
			return "bg-tight-blue";
		}
		if (status === "Ditolak" || status === "Dibatalkan") {
			return "bg-warm-red";
		}
		return "bg-smoke-gray";
	};

	const getBackgroundColor = (percentage: string) => {
		const percentageValue = Number(percentage);
		if (percentageValue < 50) {
			return "bg-red-pale border-warm-red";
		}
		if (percentageValue < 75) {
			return "bg-[#FFFAE4] border-[#EDE0C8]";
		}
		if (percentageValue <= 100) {
			return "bg-[#E4F9FF] border-[#D4ECFF]";
		}
	};

	const getFontColor = (percentage: string) => {
		const percentageValue = Number(percentage);
		if (percentageValue < 50) {
			return "text-warm-red";
		}
		if (percentageValue < 75) {
			return "text-[#FF8503]";
		}
		if (percentageValue <= 100) {
			return "text-blue-ui";
		}
	};

	return (
		<div>
			<MobileLayout>
				<div className="relative z-20 flex items-center justify-center lg:hidden">
					<div className="absolute inset-x-0 top-16 gap-4 space-y-10 pb-24">
						<div className="flex flex-col items-center justify-center space-y-10">
							<img
								src="/sikerma-logo-colorful.svg"
								alt="Sikerma Logo"
								className="w-32"
							/>

							<Search
								placeholder="Cari Pengajuan"
								onChange={(e) => debounceSeach(e.target.value)}
							/>
						</div>
						<div className="flex flex-col items-start gap-4 px-5">
							<div className="flex w-full flex-wrap justify-between">
								<div className="my-auto">
									<p className="text-left font-quicksand font-bold">
										Pengajuan
									</p>
								</div>
								<Link
									href="/cooperative-contract?tab=pengajuan"
									prefetch="click"
									classID="flex gap-2"
								>
									<div className="flex gap-2">
										<p className="text-sm text-slate-divide-900">Lihat semua</p>
										<img
											src="/chevron-right-slate.svg"
											alt="Chevron Rigt Slate Icon"
											className="w-[7px]"
										/>
									</div>
								</Link>
							</div>
							{proposal_submissions.map((proposal) => (
								<Link
									href={`/proposal-submission/${proposal.app_id}`}
									key={proposal.app_id}
									className="w-full flex"
									prefetch="click"
								>
									<CustomCard className="flex w-full flex-col gap-5 bg-transparent font-inter flex-1">
										<div className="grid grid-cols-4">
											<div className="text-[11px]">
												<p className="opacity-50">Submit:</p>
												<p className="text-soft-gray font-semibold">
													{formatDate(proposal.created_at, {
														dateStyle: "medium",
													})}
												</p>
											</div>
											<div className="text-[11px]">
												<p className="opacity-50">Tenggat:</p>
												<p className="text-soft-gray font-semibold">
													{formatDate(proposal.submission_response_deadline, {
														dateStyle: "medium",
													})}
												</p>
											</div>
											<div className="text-[11px]">
												<p className="text-[11px] opacity-50">Kategori:</p>
												<p className="text-soft-gray font-semibold">
													{proposal.cooperation_area}
												</p>
											</div>
											<div className="text-[11px]">
												<p className="text-[11px] opacity-50">Inisiator:</p>
												<p className="text-soft-gray font-semibold truncate">
													{proposal.initiator}
												</p>
											</div>
										</div>

										<p className="text-lg font-medium line-clamp-2">
											{proposal.cooperation_name}
										</p>

										{/* Add mt-auto here to push tags to bottom */}
										<div className="grid grid-cols-3 gap-2 mt-auto">
											{/* Status: Menunggu Persetujuan */}
											{proposal.latest_status === "Menunggu Persetujuan" && (
												<CustomTag
													classNames={`pr-8  ${getTagColorForProposal(
														"Menunggu Persetujuan",
													)}`}
												>
													<div className="py-1">
														<p className="text-xs font-bold uppercase">
															menunggu
														</p>
													</div>
												</CustomTag>
											)}

											{proposal.latest_status === "Dibatalkan" && (
												<CustomTag
													classNames={`pr-8  ${getTagColorForProposal(
														"Dibatalkan",
													)}`}
												>
													<div className="py-1">
														<p className="text-xs font-bold uppercase">
															dibatalkan
														</p>
													</div>
												</CustomTag>
											)}

											{/* Status: Revisi */}
											<CustomTag
												classNames={`pr-3 ${getTagColorForProposal(
													"Revisi",
												)} ${proposal.latest_status === "Revisi" ? "block" : "hidden"} `}
											>
												<div className="flex justify-between">
													<div className="my-auto">
														<p className="text-xs font-bold uppercase">
															revisi
														</p>
													</div>
													<p className="rounded-[30px] bg-white px-[7px] py-1 text-xs font-semibold text-tight-blue">
														Ke-
														{proposal.approval_revision_count}
													</p>
												</div>
											</CustomTag>

											{/* Status: Disetujui or Ditolak */}
											<CustomTag
												classNames={`pr-8  ${getTagColorForProposal(
													proposal.latest_status,
												)} ${proposal.latest_status === "Disetujui" || proposal.latest_status === "Ditolak" ? "block" : "hidden"}`}
											>
												<div className="py-1">
													<p className="text-xs font-bold uppercase">
														{proposal.latest_status}
													</p>
												</div>
											</CustomTag>
										</div>
									</CustomCard>
								</Link>
							))}
						</div>
						{activity_for_dashboard?.length > 0 && (
							<div className="px-5 space-y-4">
								<p className="text-left font-quicksand font-bold">
									Update Kegiatan
								</p>
								<div className="flex flex-col items-start gap-3 overflow-x-auto">
									<div className="flex gap-4">
										{activity_for_dashboard.map((activity) => (
											<div
												key={activity.app_id}
												className={`rounded-[17px] w-[280px] max-w-[280px] border font-inter p-5 space-y-4 ${getBackgroundColor(activity.percentage)}`}
											>
												<p className={"m-0  flex flex-col"}>
													<span
														className={
															"font-be-vietnam-pro font-light text-gray-500"
														}
													>
														Progress
													</span>
													<span
														className={`text-[80px] font-extrabold ${getFontColor(activity.percentage)}`}
													>
														{activity.percentage}%
													</span>
												</p>

												<p className="text-2xl font-extrabold truncate">
													{activity.name}
												</p>

												<div>
													<p className="text-gray-500 text-sm">Mitra</p>
													<p>{activity.partner_name}</p>
												</div>

												<div className="flex justify-between">
													<div>
														<p className="text-gray-500 text-sm">Mulai</p>
														<p className="text-gray-500 text-sm">
															{formatDate(activity.start_date, {
																dateStyle: "medium",
															})}
														</p>
													</div>
													<div>
														<p className="text-gray-500 text-sm">Selesai</p>
														<p className="text-gray-500 text-sm">
															{formatDate(activity.end_date, {
																dateStyle: "medium",
															})}
														</p>
													</div>
												</div>
											</div>
										))}
									</div>
								</div>
							</div>
						)}
					</div>
				</div>
			</MobileLayout>
			<DesktopLayout>
				<div className="flex flex-col gap-8 px-[180px] pt-10 pb-40">
					<div>
						<p className="font-inter text-sm text-blue-process">
							Hai {auth.user.name},
						</p>
						<p className="font-quicksand text-xl font-bold text-blue-ui-dark">
							Selamat Datang di Sikerma
						</p>
					</div>

					{auth.user.roles[0].name !== "inisiator_eksekutor" &&
					auth.user.roles[0].name !== "eksekutor" ? (
						<>
							<CustomCard className="shadow-none border-shadow-shallow border grid grid-cols-[1fr_1fr]">
								<div>
									<div>
										<p className="font-semibold font-dm-sans text-secondary-grey-600">
											Total Revenue{" "}
										</p>
										<span className="text-xs font-dm-sans ">
											(Terakumulasi dari dana pembayaran yang telah Lunas)
										</span>
										<p className="font-semibold font-dm-sans text-dark-grey-900 text-[34px]">
											{formatCurrency(dashboard.total_revenue_for_the_year)}
										</p>
									</div>
									<BarChartComponent data={dashboard.one_year_revenue_chart} />
									<p className="text-light-gray text-xs text-center font-inter font-medium">
										Tahun {dashboard.year_of_income}
									</p>
								</div>
								<div className="space-y-2.5 font-inter">
									<p className="font-bold m-0">Pembayaran Belum Lunas</p>
									<div className="max-h-[350px] overflow-auto p-2 space-y-2.5">
										{dashboard.upcoming_payment.map((payment) => (
											<CustomCard key={payment.app_id}>
												<div className="flex justify-between">
													<div>
														<p className="text-sm font-medium">
															Pembayaran {payment.termin} -{" "}
															{payment.contract_name}
														</p>
														<p className="text-sm text-light-gray">
															{payment.partner_name}
														</p>
														<p className="text-sm text-light-gray">
															{formatDate(payment.due_date, {
																dateStyle: "medium",
															})}
														</p>
													</div>
													<div>
														<p className="font-bold text-sm text-soft-gray">
															{formatCurrency(payment.amount)}
														</p>
													</div>
												</div>
											</CustomCard>
										))}
									</div>
								</div>
							</CustomCard>

							<div className="flex gap-[30px]">
								<CustomCard className="w-full py-[28px] px-[30px] space-y-[30px] font-inter shadow-none border-shadow-shallow border">
									<p className="font-bold text-[23px] text-meteorite text-center">
										Total Kerja Sama
									</p>
									<PieChart
										data={dashboard.cooperations.chart}
										totalData={dashboard.cooperations.total}
									/>
								</CustomCard>
								<CustomCard className="w-full py-[28px] px-[30px] space-y-[30px] font-inter shadow-none border-shadow-shallow border">
									<p className="font-bold text-[23px] text-meteorite text-center">
										Total Mitra
									</p>
									<PieChart
										data={dashboard.partners.chart}
										totalData={dashboard.partners.total}
									/>
								</CustomCard>
							</div>

							<div className="flex gap-[30px]">
								<CustomCard className="w-full py-[28px] px-[30px] space-y-[30px] font-inter shadow-none border-shadow-shallow border">
									<div className="flex justify-between">
										<p className="font-bold text-[23px] text-meteorite text-center my-auto">
											Kerja Sama
										</p>
										<p className="font-bold text-blue-process text-[43px]">
											{dashboard.cooperations.total}
										</p>
									</div>
									<div className="space-y-2.5">
										<CustomCard>
											<div className="flex justify-between text-sm">
												<p>Menunggu Persetujuan</p>
												<p className="font-bold text-soft-gray">
													{dashboard.cooperation_status.Menunggu_Persetujuan}
												</p>
											</div>
										</CustomCard>
										<CustomCard>
											<div className="flex justify-between text-sm">
												<p>Disetujui</p>
												<p className="font-bold text-soft-gray">
													{dashboard.cooperation_status.Disetujui}
												</p>
											</div>
										</CustomCard>
										<CustomCard className="bg-[#F8FAFF]">
											<div className="flex justify-between text-sm">
												<p>Revisi</p>
												<p className="font-bold text-soft-gray">
													{dashboard.cooperation_status.Revisi}
												</p>
											</div>
										</CustomCard>
										<CustomCard className="bg-[#F8FAFF]">
											<div className="flex justify-between text-sm">
												<p>Ditolak</p>
												<p className="font-bold text-soft-gray">
													{dashboard.cooperation_status.Ditolak}
												</p>
											</div>
										</CustomCard>
										<CustomCard>
											<div className="flex justify-between text-sm">
												<p>Batal</p>
												<p className="font-bold text-soft-gray">
													{dashboard.cooperation_status.Dibatalkan}
												</p>
											</div>
										</CustomCard>
									</div>
								</CustomCard>
								<CustomCard className="w-full py-[28px] px-[30px] space-y-[30px] font-inter shadow-none border-shadow-shallow border">
									<div className="flex justify-between">
										<p className="font-bold text-[23px] text-meteorite text-center my-auto">
											Kontrak
										</p>
										<p className="font-bold text-dallas-green-chart text-[43px]">
											{dashboard.contract_status.total}
										</p>
									</div>
									<div className="space-y-2.5">
										<CustomCard>
											<div className="flex justify-between text-sm">
												<p>Review</p>
												<p className="font-bold text-soft-gray">
													{dashboard.contract_status.Review}
												</p>
											</div>
										</CustomCard>
										<CustomCard className="bg-[#F8FFFA]">
											<div className="flex justify-between text-sm">
												<p>Proses Finalisasi</p>
												<p className="font-bold text-soft-gray">
													{dashboard.contract_status.Final}
												</p>
											</div>
										</CustomCard>
										<CustomCard>
											<div className="flex justify-between text-sm">
												<p>Aktif</p>
												<p className="font-bold text-soft-gray">
													{dashboard.contract_status.Aktif}
												</p>
											</div>
										</CustomCard>
										<CustomCard>
											<div className="flex justify-between text-sm">
												<p>Hampir Berakhir</p>
												<p className="font-bold text-soft-gray">
													{dashboard.contract_status.Hampir_Berakhir}
												</p>
											</div>
										</CustomCard>
										<CustomCard>
											<div className="flex justify-between text-sm">
												<p>Dibatalkan</p>
												<p className="font-bold text-soft-gray">
													{dashboard.contract_status.Dibatalkan}
												</p>
											</div>
										</CustomCard>
									</div>
								</CustomCard>
								<CustomCard className="w-full py-[28px] px-[30px] space-y-[30px] font-inter shadow-none border-shadow-shallow border">
									<div className="flex justify-between">
										<p className="font-bold text-[23px] text-meteorite text-center my-auto">
											Kegiatan
										</p>
										<p className="font-bold text-yellow-golden text-[43px]">
											{dashboard.activity_status.total}
										</p>
									</div>
									<div className="space-y-2.5">
										<CustomCard>
											<div className="flex justify-between text-sm">
												<p>Belum Dimulai</p>
												<p className="font-bold text-soft-gray">
													{dashboard.activity_status.Belum_Dimulai}
												</p>
											</div>
										</CustomCard>
										<CustomCard>
											<div className="flex justify-between text-sm">
												<p>Berlangsung</p>
												<p className="font-bold text-soft-gray">
													{dashboard.activity_status.Berlangsung}
												</p>
											</div>
										</CustomCard>
										<CustomCard className="bg-[#FFFDF8]">
											<div className="flex justify-between text-sm">
												<p>Terlambat</p>
												<p className="font-bold text-soft-gray">
													{dashboard.activity_status.Terlambat}
												</p>
											</div>
										</CustomCard>
										<CustomCard>
											<div className="flex justify-between text-sm">
												<p>Selesai</p>
												<p className="font-bold text-soft-gray">
													{dashboard.activity_status.Selesai}
												</p>
											</div>
										</CustomCard>
									</div>
								</CustomCard>
							</div>
						</>
					) : (
						<>
							<div className="flex justify-center items-center">
								<Search
									placeholder="Cari Pengajuan"
									onChange={(e) => debounceSeach(e.target.value)}
									className="mt-4"
								/>
							</div>

							<div className="flex flex-col items-start gap-[30px]">
								<div className="w-full space-y-2">
									<div className="flex w-full flex-wrap justify-between">
										<div className="my-auto">
											<p className="text-left font-quicksand font-bold">
												Pengajuan
											</p>
										</div>
										<Link
											href="/cooperative-contract?tab=pengajuan"
											prefetch="click"
											classID="flex gap-2"
										>
											<div className="flex gap-2">
												<p className="text-sm text-slate-divide-900">
													Lihat semua
												</p>
												<img
													src="/chevron-right-slate.svg"
													alt="Chevron Rigt Slate Icon"
													className="w-[7px]"
												/>
											</div>
										</Link>
									</div>
									<div className="grid grid-cols-3 w-full gap-4">
										{proposal_submissions.map((proposal) => (
											<Link
												href={`/proposal-submission/${proposal.app_id}`}
												key={proposal.app_id}
												className="w-full flex"
												prefetch="click"
											>
												<CustomCard className="flex w-full flex-col gap-5 bg-transparent font-inter flex-1">
													<div className="grid grid-cols-4">
														<div className="text-[11px]">
															<p className="opacity-50">Submit:</p>
															<p className="text-soft-gray font-semibold">
																{formatDate(proposal.created_at, {
																	dateStyle: "medium",
																})}
															</p>
														</div>
														<div className="text-[11px]">
															<p className="opacity-50">Tenggat:</p>
															<p className="text-soft-gray font-semibold">
																{formatDate(
																	proposal.submission_response_deadline,
																	{
																		dateStyle: "medium",
																	},
																)}
															</p>
														</div>
														<div className="text-[11px]">
															<p className="text-[11px] opacity-50">
																Kategori:
															</p>
															<p className="text-soft-gray font-semibold truncate">
																{proposal.cooperation_area}
															</p>
														</div>
														<div className="text-[11px]">
															<p className="text-[11px] opacity-50">
																Inisiator:
															</p>
															<p className="text-soft-gray font-semibold truncate">
																{proposal.initiator}
															</p>
														</div>
													</div>

													<p className="text-lg font-medium line-clamp-2">
														{proposal.cooperation_name}
													</p>

													{/* Add mt-auto here to push tags to bottom */}
													<div className="grid grid-cols-3 gap-2 mt-auto">
														{/* Status: Menunggu Persetujuan */}
														{proposal.latest_status ===
															"Menunggu Persetujuan" && (
															<CustomTag
																classNames={`pl-2 ${getTagColorForProposal(
																	"Menunggu Persetujuan",
																)}`}
															>
																<div className="py-1">
																	<p className="text-xs font-bold uppercase">
																		menunggu
																	</p>
																</div>
															</CustomTag>
														)}

														{proposal.latest_status === "Dibatalkan" && (
															<CustomTag
																classNames={`pl-2 ${getTagColorForProposal(
																	"Dibatalkan",
																)}`}
															>
																<div className="py-1">
																	<p className="text-xs font-bold uppercase">
																		dibatalkan
																	</p>
																</div>
															</CustomTag>
														)}

														{/* Status: Revisi */}
														<CustomTag
															classNames={`pr-3 ${getTagColorForProposal(
																"Revisi",
															)} ${proposal.latest_status === "Revisi" ? "block" : "hidden"} `}
														>
															<div className="flex justify-between">
																<div className="my-auto">
																	<p className="text-xs font-bold uppercase">
																		revisi
																	</p>
																</div>
																<p className="rounded-[30px] bg-white px-[7px] py-1 text-xs font-semibold text-tight-blue">
																	Ke-
																	{proposal.approval_revision_count}
																</p>
															</div>
														</CustomTag>

														{/* Status: Disetujui or Ditolak */}
														<CustomTag
															classNames={`pr-8  ${getTagColorForProposal(
																proposal.latest_status,
															)} ${proposal.latest_status === "Disetujui" || proposal.latest_status === "Ditolak" ? "block" : "hidden"}`}
														>
															<div className="py-1">
																<p className="text-xs font-bold uppercase">
																	{proposal.latest_status}
																</p>
															</div>
														</CustomTag>
													</div>
												</CustomCard>
											</Link>
										))}
									</div>
								</div>

								{activity_for_dashboard?.length > 0 && (
									<div className="space-y-2 w-full">
										<p className="text-left font-quicksand font-bold">
											Update Kegiatan
										</p>
										<div className="grid grid-cols-3 w-full gap-4">
											{activity_for_dashboard.map((activity) => (
												<div
													key={activity.app_id}
													className={`rounded-[17px] w-full border font-inter p-5 space-y-4 ${getBackgroundColor(activity.percentage)}`}
												>
													<p className={"m-0  flex flex-col"}>
														<span
															className={
																"font-be-vietnam-pro font-light text-gray-500"
															}
														>
															Progress
														</span>
														<span
															className={`text-[80px] font-extrabold ${getFontColor(activity.percentage)}`}
														>
															{activity.percentage}%
														</span>
													</p>

													<p className="text-2xl font-extrabold line-clamp-2">
														{activity.name}
													</p>

													<div>
														<p className="text-gray-500 text-sm">Mitra</p>
														<p>{activity.partner_name}</p>
													</div>

													<div className="flex justify-between">
														<div>
															<p className="text-gray-500 text-sm">Mulai</p>
															<p className="text-gray-500 text-sm">
																{formatDate(activity.start_date, {
																	dateStyle: "medium",
																})}
															</p>
														</div>
														<div>
															<p className="text-gray-500 text-sm">Selesai</p>
															<p className="text-gray-500 text-sm">
																{formatDate(activity.end_date, {
																	dateStyle: "medium",
																})}
															</p>
														</div>
													</div>
												</div>
											))}
										</div>
									</div>
								)}
							</div>
						</>
					)}
				</div>
			</DesktopLayout>
		</div>
	);
}
