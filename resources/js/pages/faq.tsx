import CustomCard from "@/components/custom-card";
import CustomFilePreview from "@/components/custom-file-preview";
import FormSection from "@/components/form-section";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import DesktopLayout from "@/layouts/desktop-layout";
import MobileLayout from "@/layouts/mobile-layout";
import type { SharedInterface } from "@/types";
import { usePage } from "@inertiajs/react";
import { useState } from "react";

export default function Faq() {
	const { auth } = usePage<SharedInterface>().props;
	const partner = auth.user?.partner_id;
	const civitas = auth.user?.auth_type;
	const user_role = auth.user?.roles[0].name;
	const [queryParams, setQueryParams] = useState("pengajuan-kerja-sama");

	return (
		<div>
			<MobileLayout>
				<div className="relative z-20 flex items-center justify-center lg:hidden">
					<div className="absolute inset-x-0 top-20 space-y-5 pb-24 px-5">
						<p className="text-meteorite font-medium text-lg text-center">
							Panduan Penggunaan
						</p>

						<div className="flex flex-col gap-[15px]">
							{(partner !== null ||
								user_role === "admin" ||
								user_role === "approver" ||
								user_role === "supervisor") && (
								<CustomCard className="flex-1 w-full space-y-5 font-inter">
									<FormSection name="Mitra" className="px-0" />
									<a
										target="_blank"
										href="/private/SIKERMA -  Mitra Manual Guide.pdf"
										rel="noreferrer"
									>
										<CustomFilePreview>
											<div>
												<p className="text-[13px] text-soft-gray">
													Panduan Penggunaan Mitra
												</p>
												<p className="text-meteorite text-sm">
													SIKERMA - Mitra Manual Guide.pdf
												</p>
											</div>
										</CustomFilePreview>
									</a>
								</CustomCard>
							)}
							{(civitas === "SSO" ||
								user_role === "admin" ||
								user_role === "approver" ||
								user_role === "supervisor") && (
								<CustomCard className="flex-1 w-full space-y-5 font-inter">
									<FormSection name="Civitas" className="px-0" />
									<a
										target="_blank"
										href="/private/SIKERMA -  Civitas Manual Guide.pdf"
										rel="noreferrer"
									>
										<CustomFilePreview>
											<div>
												<p className="text-[13px] text-soft-gray">
													Panduan Penggunaan Civitas
												</p>
												<p className="text-meteorite text-sm">
													SIKERMA - Civitas Manual Guide.pdf
												</p>
											</div>
										</CustomFilePreview>
									</a>
								</CustomCard>
							)}
							{(user_role === "admin" ||
								user_role === "approver" ||
								user_role === "supervisor") && (
								<CustomCard className="flex-1 w-full space-y-5 font-inter">
									<FormSection name="Staff/Admin" className="px-0" />
									<a
										target="_blank"
										href="/private/SIKERMA -  Admin_Staff Manual Guide.pdf"
										rel="noreferrer"
									>
										<CustomFilePreview>
											<div>
												<p className="text-[13px] text-soft-gray">
													Panduan Penggunaan Staff/Admin
												</p>
												<p className="text-meteorite text-sm">
													SIKERMA - Admin_Staff Manual Guide.pdf
												</p>
											</div>
										</CustomFilePreview>
									</a>
								</CustomCard>
							)}
						</div>

						<CustomCard className="space-y-5 font-inter">
							<FormSection name="Pertanyaan Umum" className="px-0" />
							<div className="flex flex-col gap-10">
								<div className="w-full space-y-5">
									<p className="text-meteorite font-bold">Kategori</p>

									<div>
										<button
											className={`p-5 flex justify-between w-full rounded-[13px] cursor-pointer ${queryParams === "pengajuan-kerja-sama" ? "bg-blue-light" : "bg-transparent"}`}
											type="button"
											onClick={() => setQueryParams("pengajuan-kerja-sama")}
										>
											<p>Pengajuan Kerja Sama</p>
											<img
												src="/chevron-right-green.svg"
												alt="chevron right green icon"
												width="7px"
												height="7px"
												className="my-auto"
											/>
										</button>
										<button
											className={`p-5 flex justify-between w-full rounded-[13px] cursor-pointer ${queryParams === "kelengkapan-data" ? "bg-blue-light" : "bg-transparent"}`}
											type="button"
											onClick={() => setQueryParams("kelengkapan-data")}
										>
											<p>Kelengkapan Data</p>
											<img
												src="/chevron-right-green.svg"
												alt="chevron right green icon"
												width="7px"
												height="7px"
												className="my-auto"
											/>
										</button>
										<button
											className={`p-5 flex justify-between w-full rounded-[13px] cursor-pointer ${queryParams === "pelaksanaan-kegiatan" ? "bg-blue-light" : "bg-transparent"}`}
											type="button"
											onClick={() => setQueryParams("pelaksanaan-kegiatan")}
										>
											<p>Pelaksanaan Kegiatan</p>
											<img
												src="/chevron-right-green.svg"
												alt="chevron right green icon"
												width="7px"
												height="7px"
												className="my-auto"
											/>
										</button>
										{(user_role === "admin" ||
											user_role === "approver" ||
											user_role === "supervisor") && (
											<button
												className={`p-5 flex justify-between w-full rounded-[13px] cursor-pointer ${queryParams === "evaluasi-kegiatan" ? "bg-blue-light" : "bg-transparent"}`}
												type="button"
												onClick={() => setQueryParams("evaluasi-kegiatan")}
											>
												<p>Evaluasi Kegiatan</p>
												<img
													src="/chevron-right-green.svg"
													alt="chevron right green icon"
													width="7px"
													height="7px"
													className="my-auto"
												/>
											</button>
										)}
									</div>
								</div>
								<div className="w-full">
									{queryParams === "pengajuan-kerja-sama" && (
										<Accordion
											type="single"
											collapsible
											defaultValue="item-1"
											className="space-y-3"
										>
											<AccordionItem
												value="item-1"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Dokumen apa saja yang diperlukan saat pengajuan?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Saat melakukan pengajuan kerjasama, Anda wajib
													melampirkan <b>dokumen pengajuan kerjasama</b>. Jika
													Anda telah menyiapkan kontrak MoU/PKS atau lampiran
													dokumen lainnya dapat dilampirkan juga namun sifatnya
													opsional jika ada.
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-2"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Bagaimana memonitoring pengajuan saya?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Masuk ke menu <b>Kerjasama</b> dan pilih{" "}
													<b>Pengajuan</b>. Akan tampil data pengajuan yang
													telah Anda submit berikut statusnya. Status pengajuan
													yaitu Menunggu Pengajuan, Revisi, Disetujui, Ditolak
													dan Dibatalkan. Jika status Anda masih{" "}
													<b>Menunggu Pengajuan</b> artinya pengajuan belum
													diproses.
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-3"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Berapa lama jangka waktu pengajuan kerjasama diproses?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Anda sebagai pengaju dapat menentukan lama jangka
													waktu pengajuan kerjasama berdasarkan{" "}
													<b>Tenggat Usulan</b>
													pada form pengajuan. Jika pengajuan Anda tidak
													mendapatkan respon dari Approver FPsi hingga jangka
													waktu yang telah Anda tentukan maka pengajuan Anda
													otomatis dibatalkan oleh sistem.
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-4"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Bagaimana jika pengajuan saya dibatalkan?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Anda dapat melakukan pengajuan ulang.
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-5"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Apakah saya dapat membatalkan pengajuan yang telah
													saya ajukan?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Anda dapat membatalkan pengajuan kerjasama hanya jika
													pengajuan Anda belum ditindaklanjuti oleh Approver.
													Status pengajuan berstatus <b>Menunggu Persetujuan</b>
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-6"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Bagaimana jika pengajuan saya berstatus revisi?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Anda dapat melakukan revisi pengajuan berdasarkan
													catatan revisi dari Approver. Form pengajuan dapat
													Anda edit lalu lakukan submit form untuk selanjutnya
													di cek kembali oleh Approver.
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-7"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Bagaimana jika pengajuan saya ditolak?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Ada beberapa alasan pengajuan ditolak misalnya
													kelengkapan data mitra tidak dipenuhi hingga batas
													waktu yang ditentukan atau pengajuan kerjasama tidak
													sesuai lingkup kerjasama fakultas psikologi UI. Anda
													dapat melakukan pengajuan baru setelah berkoordinasi
													lebih lanjut dengan tim FPsi UI
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-8"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Setelah pengajuan saya disetujui, apa yang perlu
													dilakukan?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Setelah pengajuan disetujui tahap selanjutnya adalah
													kontrak kerjasama. Akses menu Kerjasama pilih
													Pengajuan dan pilih pengajuan yang disetujui. Dibagian
													bawah halaman terdapat tombol <b>Proses Kontrak</b>.
													Proses Kontrak ini dapat dilakukan oleh Mitra atau
													Approver.
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-9"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Perlu diketahui mengenai Form Kontrak yang muncul saat
													klik Tombol Proses Kontrak
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Form kontrak perlu menentukan{" "}
													<b>
														batas finalisasi kontrak, upload kontrak PKS/MoU
													</b>{" "}
													dan <b>Kontrak Mulai/Berakhir</b> jika belum
													dilampirkan saat pengajuan awal. Batas finalisasi ini
													menjadi deadline atau jangka waktu proses kontrak dari
													review hingga finalisasi.
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-10"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Tombol Proses Kontrak tidak muncul pada data pengajuan
													disetujui
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Jika tombol tidak muncul maka <b>cek data kontrak</b>{" "}
													pada menu <b>Kerjasama pilih Kontrak</b>. Kemungkinan
													telah disubmit oleh salah satu pihak antara Mitra atau
													Internal Civitas dikarenakan proses ini hanya dapat
													dilakukan sekali dan salah satu pihak yang membuat
													mewakili kedua pihak.
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-11"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Bagaimana memonitoring proses kontrak?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Masuk ke <b>menu Kerjasama</b> dan{" "}
													<b>pilik Kontrak</b>. Anda dapat melihat data kontrak
													beserta status. Status kontrak diantaranya Review,
													Finalisasi, Aktif, Hampir Berakhir dan Dibatalkan.
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-12"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Berapa lama jangka waktu kontrak diproses hingga
													difinalisasi
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Jangka waktu kontrak di proses mulai dari review,
													revisi hingga finalisasi ditentukan pada pengisian{" "}
													<b>Batas Finalisasi</b> di <b>form Kontrak</b>
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-13"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Bagaimana jika ada revisi terhadap kontrak?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Revisi kontrak ini bisa terjadi pada kedua pihak, maka
													dari itu ada tahap review kontrak. Status Review
													Kontrak berarti Anda dan Approver FPsi akan saling
													mereview dokumen terbaru yang telah direvisi. Jika
													telah sepakat terhadap dokumen mana yang final maka
													Approver FPsi akan melanjutkan ke tahap Finalisasi.
													Catatan: perlu dipastikan dokumen yang final ini sudah
													memiliki nomor dokumen dari kedua pihak karna harus
													dicantumkan saat finalisasi.
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-14"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Jika sudah di finalisasi maka kontrak sudah disetujui
													kedua pihak?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Ya, tahap finalisasi artinya tinggal melengkapi dan
													fiksasi data data yang sebelumnya diisi pada form
													kontrak. Dokumen kontrak yang tersimpan harus sudah
													disetujui atau ditandatangani kedua pihak.
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-15"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Bagaimana jika kontrak saya Dibatalkan?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Kontrak hanya dapat dibatalkan oleh Approver FPsi maka
													mitra dapat berkomunikasi terlebih dahulu untuk
													meminta pembatalan kontrak. Jika kontrak dibatalkan
													artinya kerjasama dibatalkan dan tidak dapat
													dilanjutkan
												</AccordionContent>
											</AccordionItem>
										</Accordion>
									)}
									{queryParams === "kelengkapan-data" && (
										<Accordion
											type="single"
											collapsible
											defaultValue="item-1"
											className="space-y-3"
										>
											<AccordionItem
												value="item-1"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Jika saya memiliki status Belum Verifikasi?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Jika status Anda Belum Verifikasi artinya Anda belum
													melengkapi data sehingga memungkinkan pengajuan
													kerjasama Anda ditolak karena data tidak lengkap.
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-2"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Bagaimana cara melengkapi data saya?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Setelah login, Anda sebagai mitra dapat melengkapi
													data dengan masuk ke menu Profil. Jika data lengkap
													maka status Anda dapat diverifikasi oleh tim Fakultas
													Psikologi
												</AccordionContent>
											</AccordionItem>
										</Accordion>
									)}
									{queryParams === "pelaksanaan-kegiatan" && (
										<Accordion
											type="single"
											collapsible
											defaultValue="item-1"
											className="space-y-3"
										>
											<AccordionItem
												value="item-1"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Sebagai Pelaksana, apa yang perlu diperhatikan saat
													kegiatan suatu proyek berlangsung
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Masuk ke <b> detail kegiatan</b> dan pilih{" "}
													<b>Pelaksanaan</b>, Anda dapat merincikan daftar
													pekerjaan pada proyek tersebut dan menyelesaikan
													pekerjaan. Jika proyek telah rampung diselesaikan maka
													Anda wajib untuk melaporkan kegiatan dalam bentuk
													dokumen untuk nantinya direview oleh tim FPsi
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-2"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Sebagai Supervisor, apa yang perlu diperhatikan saat
													kegiatan suatu proyek berlangsung
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Masuk ke <b>detail kegiatan</b> dan pilih{" "}
													<b>Pelaksanaan</b>, Anda dapat memonitoring progress
													proyek pada halaman pelaksanaan. Pilih{" "}
													<b>Pembayaran</b> jika proyek adalah non Nominal dan
													lakukan monitoring juga update progress Pembayaran
													dari proyek tersebut
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-3"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Jika proyek berstatus Belum Dimulai apakah saya belum
													dapat melakukan update progress terhadap proyek?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Status Belum Dimulai artinya tanggal pelaksanaan
													proyek belum mulai sesuai dengan tanggal yang telah
													ditentukan, namun Anda dapat melakukan update terhadap
													progress suatu proyek tersebut.
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-4"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Jika proyek berstatus Terlambat apakah saya tidak
													dapat lagi melakukan update progress terhadap proyek?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Status terlambat artinya tanggal pelaksanaan proyek
													telah berakhir dan menjadi penanda bagi kedua pihak
													bahwa proyek berakhir tidak sesuai dengan waktu yang
													telah ditentukan, namun Anda dapat melakukan update
													hingga menyelesaikan pelaksanaan kegiatan dari proyek
												</AccordionContent>
											</AccordionItem>
										</Accordion>
									)}
									{queryParams === "evaluasi-kegiatan" && (
										<Accordion
											type="single"
											collapsible
											defaultValue="item-1"
											className="space-y-3"
										>
											<AccordionItem
												value="item-1"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Bagaimana mengevaluasi suatu project yang telah
													selesai?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Masuk ke menu <b>Evaluasi</b> pilih <b>Evaluasi</b>.
													Data pada halaman ini adalah proyek yang telah selesai
													namun belum dilakukan evaluasi. Pilih salah satu data
													proyek yang akan dievaluasi. Anda dapat melihat hasil
													kegiatan dan mereview. Setelah direview tuliskan juga
													mengenai informasi dari evaluator
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-2"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Apakah ada batas waktu?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Sistem tidak membatasi waktu melakukan evaluasi proyek
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-3"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Setelah pelaksana dievaluasi bagaimana saya
													mendapatkan laporan terhadap project tersebut?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Proyek yang telah dievaluasi akan pindah ke halaman{" "}
													<b>Hasil</b>. Masuk ke detail evaluasi dengan klik
													salah satu data dan klik Unduh Laporan. Jika Anda
													perlu lampiran dokumen kegiatan yang telah submit oleh
													Mitra maka dapat diakses di area Laporan Kegiatan
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-4"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Apakah evaluasi ini dapat menilai kinerja
													mitra/pelaksana?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Ya, proyek yang telah dikerjakan oleh Mitra dan telah
													dievaluasi secara akumulasi akan dinilai sebagai hasil
													kinerja Mitra.
												</AccordionContent>
											</AccordionItem>
										</Accordion>
									)}
								</div>
							</div>
						</CustomCard>
					</div>
				</div>
			</MobileLayout>
			<DesktopLayout>
				<div className="flex flex-col gap-8 px-[180px] pb-44 pt-10">
					<div className="w-[750px]">
						<p className="font-quicksand text-2xl font-bold text-blue-ui-dark text-justify hyphens-auto break-words">
							Bantuan
						</p>
					</div>

					<div className="space-y-4">
						<p className="text-meteorite font-medium text-lg">
							Panduan Penggunaan
						</p>

						<div className="grid grid-cols-3 gap-[15px]">
							{(partner !== null ||
								user_role === "admin" ||
								user_role === "approver" ||
								user_role === "supervisor") && (
								<CustomCard className="flex-1 w-full space-y-5 font-inter">
									<FormSection name="Mitra" className="px-0" />
									<a
										target="_blank"
										href="/private/SIKERMA -  Mitra Manual Guide.pdf"
										rel="noreferrer"
									>
										<CustomFilePreview>
											<div>
												<p className="text-[13px] text-soft-gray">
													Panduan Penggunaan Mitra
												</p>
												<p className="text-meteorite text-sm">
													SIKERMA - Mitra Manual Guide.pdf
												</p>
											</div>
										</CustomFilePreview>
									</a>
								</CustomCard>
							)}
							{(civitas === "SSO" ||
								user_role === "admin" ||
								user_role === "approver" ||
								user_role === "supervisor") && (
								<CustomCard className="flex-1 w-full space-y-5 font-inter">
									<FormSection name="Civitas" className="px-0" />
									<a
										target="_blank"
										href="/private/SIKERMA -  Civitas Manual Guide.pdf"
										rel="noreferrer"
									>
										<CustomFilePreview>
											<div>
												<p className="text-[13px] text-soft-gray">
													Panduan Penggunaan Civitas
												</p>
												<p className="text-meteorite text-sm">
													SIKERMA - Civitas Manual Guide.pdf
												</p>
											</div>
										</CustomFilePreview>
									</a>
								</CustomCard>
							)}
							{(user_role === "admin" ||
								user_role === "approver" ||
								user_role === "supervisor") && (
								<CustomCard className="flex-1 w-full space-y-5 font-inter">
									<FormSection name="Staff/Admin" className="px-0" />
									<a
										target="_blank"
										href="/private/SIKERMA -  Admin_Staff Manual Guide.pdf"
										rel="noreferrer"
									>
										<CustomFilePreview>
											<div>
												<p className="text-[13px] text-soft-gray">
													Panduan Penggunaan Staff/Admin
												</p>
												<p className="text-meteorite text-sm">
													SIKERMA - Admin_Staff Manual Guide.pdf
												</p>
											</div>
										</CustomFilePreview>
									</a>
								</CustomCard>
							)}
						</div>
						<CustomCard className="flex-1 w-full space-y-5 font-inter">
							<FormSection name="Pertanyaan Umum" className="px-0" />
							<div className="flex gap-10">
								<div className="w-1/2 space-y-5">
									<p className="text-meteorite font-bold">Kategori</p>

									<div>
										<button
											className={`p-5 flex justify-between w-full rounded-[13px] cursor-pointer ${queryParams === "pengajuan-kerja-sama" ? "bg-blue-light" : "bg-transparent"}`}
											type="button"
											onClick={() => setQueryParams("pengajuan-kerja-sama")}
										>
											<p>Pengajuan Kerja Sama</p>
											<img
												src="/chevron-right-green.svg"
												alt="chevron right green icon"
												width="7px"
												height="7px"
												className="my-auto"
											/>
										</button>
										<button
											className={`p-5 flex justify-between w-full rounded-[13px] cursor-pointer ${queryParams === "kelengkapan-data" ? "bg-blue-light" : "bg-transparent"}`}
											type="button"
											onClick={() => setQueryParams("kelengkapan-data")}
										>
											<p>Kelengkapan Data</p>
											<img
												src="/chevron-right-green.svg"
												alt="chevron right green icon"
												width="7px"
												height="7px"
												className="my-auto"
											/>
										</button>
										<button
											className={`p-5 flex justify-between w-full rounded-[13px] cursor-pointer ${queryParams === "pelaksanaan-kegiatan" ? "bg-blue-light" : "bg-transparent"}`}
											type="button"
											onClick={() => setQueryParams("pelaksanaan-kegiatan")}
										>
											<p>Pelaksanaan Kegiatan</p>
											<img
												src="/chevron-right-green.svg"
												alt="chevron right green icon"
												width="7px"
												height="7px"
												className="my-auto"
											/>
										</button>
										{(user_role === "admin" || user_role === "approver") && (
											<button
												className={`p-5 flex justify-between w-full rounded-[13px] cursor-pointer ${queryParams === "evaluasi-kegiatan" ? "bg-blue-light" : "bg-transparent"}`}
												type="button"
												onClick={() => setQueryParams("evaluasi-kegiatan")}
											>
												<p>Evaluasi Kegiatan</p>
												<img
													src="/chevron-right-green.svg"
													alt="chevron right green icon"
													width="7px"
													height="7px"
													className="my-auto"
												/>
											</button>
										)}
									</div>
								</div>
								<div className="w-full">
									{queryParams === "pengajuan-kerja-sama" && (
										<Accordion
											type="single"
											collapsible
											defaultValue="item-1"
											className="space-y-3"
										>
											<AccordionItem
												value="item-1"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Dokumen apa saja yang diperlukan saat pengajuan?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Saat melakukan pengajuan kerjasama, Anda wajib
													melampirkan <b>dokumen pengajuan kerjasama</b>. Jika
													Anda telah menyiapkan kontrak MoU/PKS atau lampiran
													dokumen lainnya dapat dilampirkan juga namun sifatnya
													opsional jika ada.
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-2"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Bagaimana memonitoring pengajuan saya?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Masuk ke menu <b>Kerjasama</b> dan pilih{" "}
													<b>Pengajuan</b>. Akan tampil data pengajuan yang
													telah Anda submit berikut statusnya. Status pengajuan
													yaitu Menunggu Pengajuan, Revisi, Disetujui, Ditolak
													dan Dibatalkan. Jika status Anda masih{" "}
													<b>Menunggu Pengajuan</b> artinya pengajuan belum
													diproses.
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-3"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Berapa lama jangka waktu pengajuan kerjasama diproses?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Anda sebagai pengaju dapat menentukan lama jangka
													waktu pengajuan kerjasama berdasarkan{" "}
													<b>Tenggat Usulan</b>
													pada form pengajuan. Jika pengajuan Anda tidak
													mendapatkan respon dari Approver FPsi hingga jangka
													waktu yang telah Anda tentukan maka pengajuan Anda
													otomatis dibatalkan oleh sistem.
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-4"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Bagaimana jika pengajuan saya dibatalkan?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Anda dapat melakukan pengajuan ulang.
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-5"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Apakah saya dapat membatalkan pengajuan yang telah
													saya ajukan?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Anda dapat membatalkan pengajuan kerjasama hanya jika
													pengajuan Anda belum ditindaklanjuti oleh Approver.
													Status pengajuan berstatus <b>Menunggu Persetujuan</b>
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-6"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Bagaimana jika pengajuan saya berstatus revisi?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Anda dapat melakukan revisi pengajuan berdasarkan
													catatan revisi dari Approver. Form pengajuan dapat
													Anda edit lalu lakukan submit form untuk selanjutnya
													di cek kembali oleh Approver.
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-7"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Bagaimana jika pengajuan saya ditolak?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Ada beberapa alasan pengajuan ditolak misalnya
													kelengkapan data mitra tidak dipenuhi hingga batas
													waktu yang ditentukan atau pengajuan kerjasama tidak
													sesuai lingkup kerjasama fakultas psikologi UI. Anda
													dapat melakukan pengajuan baru setelah berkoordinasi
													lebih lanjut dengan tim FPsi UI
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-8"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Setelah pengajuan saya disetujui, apa yang perlu
													dilakukan?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Setelah pengajuan disetujui tahap selanjutnya adalah
													kontrak kerjasama. Akses menu Kerjasama pilih
													Pengajuan dan pilih pengajuan yang disetujui. Dibagian
													bawah halaman terdapat tombol <b>Proses Kontrak</b>.
													Proses Kontrak ini dapat dilakukan oleh Mitra atau
													Approver.
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-9"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Perlu diketahui mengenai Form Kontrak yang muncul saat
													klik Tombol Proses Kontrak
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Form kontrak perlu menentukan{" "}
													<b>
														batas finalisasi kontrak, upload kontrak PKS/MoU
													</b>{" "}
													dan <b>Kontrak Mulai/Berakhir</b> jika belum
													dilampirkan saat pengajuan awal. Batas finalisasi ini
													menjadi deadline atau jangka waktu proses kontrak dari
													review hingga finalisasi.
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-10"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Tombol Proses Kontrak tidak muncul pada data pengajuan
													disetujui
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Jika tombol tidak muncul maka <b>cek data kontrak</b>{" "}
													pada menu <b>Kerjasama pilih Kontrak</b>. Kemungkinan
													telah disubmit oleh salah satu pihak antara Mitra atau
													Internal Civitas dikarenakan proses ini hanya dapat
													dilakukan sekali dan salah satu pihak yang membuat
													mewakili kedua pihak.
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-11"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Bagaimana memonitoring proses kontrak?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Masuk ke <b>menu Kerjasama</b> dan{" "}
													<b>pilik Kontrak</b>. Anda dapat melihat data kontrak
													beserta status. Status kontrak diantaranya Review,
													Finalisasi, Aktif, Hampir Berakhir dan Dibatalkan.
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-12"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Berapa lama jangka waktu kontrak diproses hingga
													difinalisasi
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Jangka waktu kontrak di proses mulai dari review,
													revisi hingga finalisasi ditentukan pada pengisian{" "}
													<b>Batas Finalisasi</b> di <b>form Kontrak</b>
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-13"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Bagaimana jika ada revisi terhadap kontrak?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Revisi kontrak ini bisa terjadi pada kedua pihak, maka
													dari itu ada tahap review kontrak. Status Review
													Kontrak berarti Anda dan Approver FPsi akan saling
													mereview dokumen terbaru yang telah direvisi. Jika
													telah sepakat terhadap dokumen mana yang final maka
													Approver FPsi akan melanjutkan ke tahap Finalisasi.
													Catatan: perlu dipastikan dokumen yang final ini sudah
													memiliki nomor dokumen dari kedua pihak karna harus
													dicantumkan saat finalisasi.
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-14"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Jika sudah di finalisasi maka kontrak sudah disetujui
													kedua pihak?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Ya, tahap finalisasi artinya tinggal melengkapi dan
													fiksasi data data yang sebelumnya diisi pada form
													kontrak. Dokumen kontrak yang tersimpan harus sudah
													disetujui atau ditandatangani kedua pihak.
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-15"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Bagaimana jika kontrak saya Dibatalkan?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Kontrak hanya dapat dibatalkan oleh Approver FPsi maka
													mitra dapat berkomunikasi terlebih dahulu untuk
													meminta pembatalan kontrak. Jika kontrak dibatalkan
													artinya kerjasama dibatalkan dan tidak dapat
													dilanjutkan
												</AccordionContent>
											</AccordionItem>
										</Accordion>
									)}
									{queryParams === "kelengkapan-data" && (
										<Accordion
											type="single"
											collapsible
											defaultValue="item-1"
											className="space-y-3"
										>
											<AccordionItem
												value="item-1"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Jika saya memiliki status Belum Verifikasi?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Jika status Anda Belum Verifikasi artinya Anda belum
													melengkapi data sehingga memungkinkan pengajuan
													kerjasama Anda ditolak karena data tidak lengkap.
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-2"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Bagaimana cara melengkapi data saya?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Setelah login, Anda sebagai mitra dapat melengkapi
													data dengan masuk ke menu Profil. Jika data lengkap
													maka status Anda dapat diverifikasi oleh tim Fakultas
													Psikologi
												</AccordionContent>
											</AccordionItem>
										</Accordion>
									)}
									{queryParams === "pelaksanaan-kegiatan" && (
										<Accordion
											type="single"
											collapsible
											defaultValue="item-1"
											className="space-y-3"
										>
											<AccordionItem
												value="item-1"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Sebagai Pelaksana, apa yang perlu diperhatikan saat
													kegiatan suatu proyek berlangsung
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Masuk ke <b> detail kegiatan</b> dan pilih{" "}
													<b>Pelaksanaan</b>, Anda dapat merincikan daftar
													pekerjaan pada proyek tersebut dan menyelesaikan
													pekerjaan. Jika proyek telah rampung diselesaikan maka
													Anda wajib untuk melaporkan kegiatan dalam bentuk
													dokumen untuk nantinya direview oleh tim FPsi
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-2"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Sebagai Supervisor, apa yang perlu diperhatikan saat
													kegiatan suatu proyek berlangsung
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Masuk ke <b>detail kegiatan</b> dan pilih{" "}
													<b>Pelaksanaan</b>, Anda dapat memonitoring progress
													proyek pada halaman pelaksanaan. Pilih{" "}
													<b>Pembayaran</b> jika proyek adalah non Nominal dan
													lakukan monitoring juga update progress Pembayaran
													dari proyek tersebut
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-3"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Jika proyek berstatus Belum Dimulai apakah saya belum
													dapat melakukan update progress terhadap proyek?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Status Belum Dimulai artinya tanggal pelaksanaan
													proyek belum mulai sesuai dengan tanggal yang telah
													ditentukan, namun Anda dapat melakukan update terhadap
													progress suatu proyek tersebut.
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-4"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Jika proyek berstatus Terlambat apakah saya tidak
													dapat lagi melakukan update progress terhadap proyek?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Status terlambat artinya tanggal pelaksanaan proyek
													telah berakhir dan menjadi penanda bagi kedua pihak
													bahwa proyek berakhir tidak sesuai dengan waktu yang
													telah ditentukan, namun Anda dapat melakukan update
													hingga menyelesaikan pelaksanaan kegiatan dari proyek
												</AccordionContent>
											</AccordionItem>
										</Accordion>
									)}
									{queryParams === "evaluasi-kegiatan" && (
										<Accordion
											type="single"
											collapsible
											defaultValue="item-1"
											className="space-y-3"
										>
											<AccordionItem
												value="item-1"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Bagaimana mengevaluasi suatu project yang telah
													selesai?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Masuk ke menu <b>Evaluasi</b> pilih <b>Evaluasi</b>.
													Data pada halaman ini adalah proyek yang telah selesai
													namun belum dilakukan evaluasi. Pilih salah satu data
													proyek yang akan dievaluasi. Anda dapat melihat hasil
													kegiatan dan mereview. Setelah direview tuliskan juga
													mengenai informasi dari evaluator
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-2"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Apakah ada batas waktu?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Sistem tidak membatasi waktu melakukan evaluasi proyek
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-3"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Setelah pelaksana dievaluasi bagaimana saya
													mendapatkan laporan terhadap project tersebut?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Proyek yang telah dievaluasi akan pindah ke halaman{" "}
													<b>Hasil</b>. Masuk ke detail evaluasi dengan klik
													salah satu data dan klik Unduh Laporan. Jika Anda
													perlu lampiran dokumen kegiatan yang telah submit oleh
													Mitra maka dapat diakses di area Laporan Kegiatan
												</AccordionContent>
											</AccordionItem>
											<AccordionItem
												value="item-4"
												className="w-full rounded-[15px] bg-white px-[23px] shadow-card"
											>
												<AccordionTrigger>
													Apakah evaluasi ini dapat menilai kinerja
													mitra/pelaksana?
												</AccordionTrigger>
												<AccordionContent className="text-justify hyphens-auto break-words">
													Ya, proyek yang telah dikerjakan oleh Mitra dan telah
													dievaluasi secara akumulasi akan dinilai sebagai hasil
													kinerja Mitra.
												</AccordionContent>
											</AccordionItem>
										</Accordion>
									)}
								</div>
							</div>
						</CustomCard>
					</div>
				</div>
			</DesktopLayout>
		</div>
	);
}
