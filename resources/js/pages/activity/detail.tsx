import CustomCard from '@/components/custom-card';
import CustomHeader from '@/components/custom-header';
import CustomTabGroup from '@/components/custom-tab-group';
import CustomTag from '@/components/custom-tag';
import FormSection from '@/components/form-section';
import DesktopLayout from '@/layouts/desktop-layout';
import MobileLayout from '@/layouts/mobile-layout';
import { formatCurrency, formatDate } from '@/lib/utils';
import type {
    ActivityForm,
    DocumentInterface,
    SharedInterface,
    WorkList,
} from '@/types';
import { router, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

export default function ActivityDetail() {
    const { activity } = usePage<SharedInterface>().props;
    console.log(activity);
    const [tab, setTab] = useState('detil');

    const { data, setData, errors, post } = useForm<ActivityForm>({
        app_id: activity.app_id,
        documents: [
            {
                app_id: uuidv4(),
                file: undefined,
            },
        ],
        work_lists: [],
    });

    const firstPIC = activity.list_of_pic[0];

    const getTagColor = (status: string) => {
        if (status === 'Selesai') {
            return 'bg-lime-green text-white';
        }
        if (status === 'Berlangsung') {
            return 'bg-tight-blue text-white';
        }
        return 'bg-gray-smoke text-soft-gray';
    };

    function handleDocumentChange<
        K extends keyof Omit<DocumentInterface, 'id'>,
    >(id: string, field: K, value: DocumentInterface[K]) {
        const updated = data.documents.map((doc) =>
            doc.app_id === id ? { ...doc, [field]: value } : doc,
        );
        setData('documents', updated);
    }

    const addDocument = () => {
        const newDocument: DocumentInterface = {
            app_id: uuidv4(),
            file: undefined,
        };
        setData('documents', [...data.documents, newDocument]);
    };

    const removeDocument = (id: string) => {
        setData(
            'documents',
            data.documents.filter((d) => d.app_id !== id),
        );
    };

    function handleWorkItemhange<K extends keyof Omit<WorkList, 'id'>>(
        id: string,
        field: K,
        value: WorkList[K],
    ) {
        const updated = data.work_lists.map((doc) =>
            doc.app_id === id ? { ...doc, [field]: value } : doc,
        );
        setData('work_lists', updated);
    }

    const addWorkItem = () => {
        const newWorkItem: WorkList = {
            app_id: uuidv4(),
            name: '',
            status: 'Belum Selesai',
            updated_at: new Date(),
            attachment: undefined,
        };
        setData('work_lists', [...data.work_lists, newWorkItem]);
    };

    const removeWorkItem = (id: string) => {
        setData(
            'work_lists',
            data.work_lists.filter((d) => d.app_id !== id),
        );
    };

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        post('/activity/{id}', {
            preserveScroll: true,
            onSuccess: () => {
                router.reload({ only: ['activity'] });
            },
        });
    }

    function finishActivity() {
        router.post(
            '/activity/{id}/finish',
            {
                app_id: activity.app_id,
            },
            {
                preserveScroll: true,
            },
        );
    }

    return (
        <div>
            <MobileLayout>
                <div className="relative lg:hidden">
                    <div className="absolute inset-x-0 top-10 gap-4 space-y-6 overflow-auto pb-20 font-inter">
                        <CustomHeader
                            name="Kegiatan"
                            path="/activity?tab=kegiatan"
                        />

                        <div className="space-y-4 px-5">
                            <div>
                                <p className="text-xs text-soft-gray">
                                    ID Kegiatan
                                </p>
                                <p className="text-sm font-medium text-meteorite">
                                    {activity.code}
                                </p>
                            </div>
                            <div className="space-y-5">
                                <div>
                                    <p className="text-3xl font-medium text-dallas-green-hover">
                                        {activity.name}
                                    </p>
                                </div>
                                <div className="grid grid-cols-3">
                                    <div>
                                        <p className="text-xs text-soft-gray">
                                            Mulai
                                        </p>
                                        <p className="text-sm font-medium text-meteorite">
                                            {formatDate(activity.start_date, {
                                                dateStyle: 'medium',
                                            })}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-soft-gray">
                                            Selesai
                                        </p>
                                        <p className="text-sm font-medium text-meteorite">
                                            {formatDate(activity.end_date, {
                                                dateStyle: 'medium',
                                            })}
                                        </p>
                                    </div>
                                    <div className="my-auto">
                                        <CustomTag
                                            classNames={`uppercase py-2 px-[15px] w-[130px] ${getTagColor(activity.status)}`}
                                        >
                                            <p className="text-xs font-semibold">
                                                {activity.status}
                                            </p>
                                        </CustomTag>
                                    </div>
                                </div>
                            </div>
                            <CustomCard className="space-y-4 bg-green-pale shadow-green-card">
                                <div className="space-y-1">
                                    <p className="text-sm text-soft-gray">
                                        Nilai Kerja Sama
                                    </p>
                                    <p className="text-lg font-medium text-dallas-green-hover">
                                        {formatCurrency(
                                            activity.cooperative_value,
                                        )}
                                    </p>
                                </div>
                                <div className="grid grid-cols-2">
                                    <div className="space-y-4">
                                        <div className="font-inter">
                                            <p className="text-sm text-soft-gray">
                                                Area Kerja Sama
                                            </p>
                                            <p className="font-medium">
                                                {activity.cooperative_area}
                                            </p>
                                        </div>
                                        <div className="font-inter">
                                            <p className="text-sm text-soft-gray">
                                                Aktifitas
                                            </p>
                                            <p className="font-medium">
                                                {activity.cooperative_activity}
                                            </p>
                                        </div>
                                        <div className="font-inter">
                                            <p className="text-sm text-soft-gray">
                                                Mitra
                                            </p>
                                            <p className="font-medium">
                                                {activity.partner_name}
                                            </p>
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-sm text-soft-gray">
                                            Progress
                                        </p>
                                        <div>
                                            <div className="flex w-full gap-2 border-b py-2">
                                                <div className="my-auto">
                                                    <img
                                                        src="/not-complete-check.svg"
                                                        alt="Not Complete Check Icon"
                                                        className="h-5 w-5"
                                                    />
                                                </div>
                                                <div className="w-full">
                                                    <p className="font-medium">
                                                        Pekerjaan
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex w-full gap-2 border-b py-2">
                                                <div className="my-auto">
                                                    <img
                                                        src="/not-complete-check.svg"
                                                        alt="Not Complete Check Icon"
                                                        className="h-5 w-5"
                                                    />
                                                </div>
                                                <div className="w-full">
                                                    <p className="font-medium">
                                                        Laporan Kegiatan
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex w-full gap-2 border-b py-2">
                                                <div className="my-auto">
                                                    <img
                                                        src="/not-complete-check.svg"
                                                        alt="Not Complete Check Icon"
                                                        className="h-5 w-5"
                                                    />
                                                </div>
                                                <div className="w-full">
                                                    <p className="font-medium">
                                                        Pembayaran
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </CustomCard>

                            {tab === 'detil' && (
                                <>
                                    {/*  ==================== PIC SECTION ====================  */}
                                    <FormSection
                                        name="Penanggung Jawab"
                                        className="px-0"
                                    />
                                    <CustomCard className="space-y-4 bg-white shadow-card">
                                        <div className="space-y-3">
                                            <p className="font-quicksand font-bold text-blue-process">
                                                Civitas UI
                                            </p>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <p className="text-sm text-soft-gray">
                                                        Yang bertandatangan
                                                    </p>
                                                    <p className="font-medium text-meteorite">
                                                        {
                                                            activity.undersigned_parties_from_university
                                                        }
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-soft-gray">
                                                        Jabatan
                                                    </p>
                                                    <p className="font-medium text-meteorite">
                                                        {
                                                            activity.university_position
                                                        }
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="space-y-3">
                                            <p className="font-quicksand font-bold text-blue-process">
                                                Mitra
                                            </p>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <p className="text-sm text-soft-gray">
                                                        Yang bertandatangan
                                                    </p>
                                                    <p className="font-medium text-meteorite">
                                                        {
                                                            activity.undersigned_parties_from_partner
                                                        }
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-soft-gray">
                                                        Jabatan
                                                    </p>
                                                    <p className="font-medium text-meteorite">
                                                        {
                                                            activity.partner_position
                                                        }
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="space-y-3">
                                            <p className="font-quicksand font-bold text-blue-process">
                                                Pelaksana
                                            </p>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <p className="text-sm text-soft-gray">
                                                        Pihak
                                                    </p>
                                                    <p className="font-medium text-meteorite">
                                                        {activity.implementer}
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-soft-gray">
                                                        PIC
                                                    </p>
                                                    <p className="font-medium text-meteorite">
                                                        {
                                                            activity.pic_implementer
                                                        }
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </CustomCard>

                                    {/*  ==================== PARTNER SECTION ====================  */}
                                    <FormSection
                                        name="Mitra"
                                        className="px-0"
                                    />
                                    <CustomCard className="space-y-4 bg-white shadow-card">
                                        <div>
                                            <p className="text-sm text-soft-gray">
                                                Nama Mitra
                                            </p>
                                            <p className="border-b border-blue-mist pb-2 text-lg font-medium text-blue-process">
                                                {activity.partner_name}
                                            </p>
                                        </div>
                                        <div className="grid grid-cols-2">
                                            <div>
                                                <p className="text-sm text-soft-gray">
                                                    Jenis Mitra
                                                </p>
                                                <p className="font-medium text-meteorite">
                                                    {activity.partner_type}
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-sm text-soft-gray">
                                                    Email
                                                </p>
                                                <p className="w-40 truncate font-medium text-meteorite">
                                                    {firstPIC.email}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-2">
                                            <div>
                                                <p className="text-sm text-soft-gray">
                                                    Mitra PIC
                                                </p>
                                                <p className="font-medium text-meteorite">
                                                    {firstPIC.name}
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-sm text-soft-gray">
                                                    Jabatan
                                                </p>
                                                <p className="w-40 truncate font-medium text-meteorite">
                                                    {firstPIC.occupation}
                                                </p>
                                            </div>
                                        </div>
                                        <div>
                                            <p className="text-sm text-soft-gray">
                                                Kontak PIC
                                            </p>
                                            <p className="font-medium text-meteorite">
                                                {firstPIC.phone_number}
                                            </p>
                                        </div>
                                    </CustomCard>
                                </>
                            )}
                        </div>
                    </div>
                    <CustomTabGroup
                        tabs={[
                            {
                                id: 'detil',
                                value: 'detil',
                                name: 'Detil',
                            },
                            {
                                id: 'pelaksanaan',
                                value: 'pelaksanaan',
                                name: 'Pelaksanaan',
                            },
                            {
                                id: 'pembayaran',
                                value: 'pembayaran',
                                name: 'Pembayaran',
                            },
                        ]}
                        defaultValue={tab as string}
                        onValueChange={(e) => setTab(e)}
                        className="bottom-2"
                    />
                </div>
            </MobileLayout>

            <DesktopLayout>
                <div className="flex flex-col gap-6 px-[217px] py-10">
                    <p className="font-quicksand text-2xl font-bold text-blue-ui-dark">
                        Dashboard
                    </p>
                </div>
            </DesktopLayout>
        </div>

        //     <form onSubmit={submit} className="space-y-6">
        //         <section>
        //             <Button
        //                 type="button"
        //                 onClick={addDocument}
        //                 className="float-right"
        //             >
        //                 Tambah
        //             </Button>
        //             <div className="w-full space-y-8">
        //                 {data.documents.map((document, index) => (
        //                     <div key={document.app_id} className="flex gap-2">
        //                         <div className="flex flex-col">
        //                             <p>Dokumen {index + 1}</p>
        //                             <div className="flex gap-4">
        //                                 <div>
        //                                     <Input
        //                                         type="file"
        //                                         id="document"
        //                                         onChange={(e) => {
        //                                             handleDocumentChange(
        //                                                 document.app_id,
        //                                                 'file',
        //                                                 e.target?.files?.[0],
        //                                             );
        //                                         }}
        //                                         accept="image/jpeg,image/png,application/pdf"
        //                                     />
        //                                 </div>
        //                             </div>
        //                         </div>
        //                         <button
        //                             type="button"
        //                             onClick={() =>
        //                                 removeDocument(document.app_id)
        //                             }
        //                             className="my-auto"
        //                         >
        //                             Hapus
        //                         </button>
        //                     </div>
        //                 ))}
        //             </div>
        //         </section>

        //         <section>
        //             <Button
        //                 type="button"
        //                 onClick={addWorkItem}
        //                 className="float-right"
        //             >
        //                 Tambah
        //             </Button>
        //             {data.work_lists.map((workItem, index) => (
        //                 <div key={workItem.app_id} className="flex gap-2">
        //                     <div className="flex flex-col">
        //                         <p>Work Item {index + 1}</p>
        //                         <div>
        //                             <Input
        //                                 type="text"
        //                                 id="document"
        //                                 onChange={(e) =>
        //                                     handleWorkItemhange(
        //                                         workItem.app_id,
        //                                         'name',
        //                                         e.target.value,
        //                                     )
        //                                 }
        //                             />
        //                         </div>
        //                     </div>

        //                     <button
        //                         type="button"
        //                         onClick={() => removeWorkItem(workItem.app_id)}
        //                         className="my-auto"
        //                     >
        //                         Hapus
        //                     </button>
        //                 </div>
        //             ))}
        //         </section>

        //         <div className="flex items-center justify-center">
        //             <Button type="submit" className="w-full">
        //                 Simpan
        //             </Button>
        //         </div>
        //     </form>

        //     {activity.paymentTerms?.map((paymentTerm) => (
        //         <div key={paymentTerm.app_id} className="flex gap-6">
        //             <p>{paymentTerm.name}</p>
        //             <p>{paymentTerm.amount}</p>
        //             <p>
        //                 {new Date(
        //                     `${paymentTerm.due_date}Z`,
        //                 ).toLocaleDateString()}
        //             </p>
        //             <p>{paymentTerm.status}</p>
        //             <p>{paymentTerm.proof_of_payment}</p>
        //         </div>
        //     ))}

        //     <Form
        //         action="/activity/{id}/pay"
        //         method="post"
        //         transform={(data) => ({
        //             ...data,
        //             paid_amount:
        //                 typeof data?.paid_amount === 'string'
        //                     ? data.paid_amount.replace(/\D/g, '')
        //                     : data.paid_amount,
        //         })}
        //     >
        //         <input type="hidden" name="app_id" value={'owygprl2w6o9jr7'} />
        //         <div>
        //             <Label htmlFor="paid-amount">Nominal</Label>
        //             <CurrencyInput
        //                 id="paid-amount"
        //                 prefix="Rp"
        //                 decimalsLimit={2}
        //                 className="flex h-9 w-full min-w-0 rounded-md rounded-r-none border border-r-0 border-input bg-white px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-sm dark:aria-invalid:ring-destructive/40"
        //                 intlConfig={{
        //                     locale: 'id-ID',
        //                     currency: 'IDR',
        //                 }}
        //                 name="paid_amount"
        //             />
        //         </div>
        //         <div>
        //             <Label htmlFor="proof-of-payment">Proof of Payment</Label>
        //             <Input
        //                 type="file"
        //                 id="proof-of-payment"
        //                 onChange={(e) => {
        //                     const file = e.target?.files?.[0];
        //                     const maximumSize = 5242880; // 5MB
        //                     if (file && file.size > maximumSize) {
        //                         e.target.value = '';
        //                         return;
        //                     }
        //                 }}
        //                 accept="image/jpeg,image/png"
        //                 name="document"
        //             />
        //         </div>

        //         <Button>Simpan Pembayaran</Button>
        //     </Form>

        //     <Button type="button" onClick={finishActivity}>
        //         Selesaikan Kegiatan
        //     </Button>
    );
}
