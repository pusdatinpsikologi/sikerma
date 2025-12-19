import BarChartComponent from "@/components/bar-chart";
import CustomCard from "@/components/custom-card";
import DesktopLayout from "@/layouts/desktop-layout";
import MobileLayout from "@/layouts/mobile-layout";
import { formatCurrency } from "@/lib/utils";
import type { SharedInterface } from "@/types";
import { usePage } from "@inertiajs/react";
import { formatDate } from "@/lib/utils";
import PieChart from "@/components/pie-chart";

export default function Dashboard() {
	const { auth, dashboard, notifications } = usePage<SharedInterface>().props;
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
			<DesktopLayout isDashboard={true} notifications={notifications}>
				<div className="flex flex-col gap-8 px-[180px] pt-10 pb-40">
					<div>
						<p className="font-inter text-sm text-blue-process">
							Hai {auth.user.name},
						</p>
						<p className="font-quicksand text-xl font-bold text-blue-ui-dark">
							Selamat Datang di Sikerma
						</p>
					</div>

					<CustomCard className="shadow-none border-shadow-shallow border grid grid-cols-[1fr_1fr]">
						<div>
							<div>
								<p className="font-semibold font-dm-sans text-secondary-grey-600">
									Total Revenue
								</p>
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
							<p className="font-bold m-0">Pembayaran Terdekat</p>
							<div className="max-h-[350px] overflow-auto p-2 space-y-2.5">
								{dashboard.upcoming_payment.map((payment) => (
									<CustomCard key={payment.app_id}>
										<div className="flex justify-between">
											<div>
												<p className="text-sm font-medium">
													Pembayaran {payment.termin} - {payment.contract_name}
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
				</div>
			</DesktopLayout>
		</div>
	);
}
