import CustomButton from '@/components/custom-button';
import CustomCard from '@/components/custom-card';
import CustomCurrencyInput from '@/components/custom-currency-input';
import CustomHeader from '@/components/custom-header';
import CustomTabGroup from '@/components/custom-tab-group';
import CustomTag from '@/components/custom-tag';
import CustomTextarea from '@/components/custom-textarea';
import CustomUploader from '@/components/custom-uploader';
import FormSection from '@/components/form-section';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import DesktopLayout from '@/layouts/desktop-layout';
import MobileLayout from '@/layouts/mobile-layout';
import { formatCurrency, formatDate } from '@/lib/utils';
import type {
    ActivityForm,
    DocumentInterface,
    PaymentForm,
    PaymentTerm,
    SharedInterface,
    WorkList,
} from '@/types';
import { router, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

export default function ActivityDetail() {
    const { activity } = usePage<SharedInterface>().props;
    const [tab, setTab] = useState('detil');
    const [openConfirmation, setOpenConfirmation] = useState(false);
    const [openFinishConfirmation, setOpenFinishConfirmation] = useState(false);
    const [paymentDetail, setPaymentDetail] = useState<PaymentTerm>();

    const { data, setData, errors, post } = useForm<ActivityForm>({
        app_id: activity.app_id,
        implementation_results: '',
        documents: [
            {
                app_id: uuidv4(),
                file: undefined,
            },
        ],
        work_lists: [],
    });

    const {
        data: paymentData,
        setData: setPaymentData,
        errors: paymentErrors,
        post: postPayment,
        reset: resetPaymentData,
    } = useForm<PaymentForm>({
        app_id: '',
        nominal: '',
        proof_of_payment: undefined,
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
        post('/activity/{id}/save', {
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

    const getPaymentStatusTag = (status: string) => {
        if (status === 'Lunas') {
            return 'bg-lime-green text-white';
        }

        return 'bg-gray-smoke text-soft-gray';
    };

    const updatePaymentTerm = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        postPayment('/activity/pay', {
            preserveScroll: true,
            onSuccess: () => {
                resetPaymentData();
                setOpenConfirmation(false);
                router.reload({ only: ['activity'] });
            },
        });
    };

    return (
        <div>
            <MobileLayout>
                <div className="relative lg:hidden">
                    <div className="absolute inset-x-0 top-10 gap-4 space-y-6 overflow-auto pb-24 font-inter">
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

                            {tab === 'pelaksanaan' && (
                                <div className="space-y-4">
                                    <FormSection
                                        name="Laporan Kegiatan"
                                        useAnotherElement
                                        className="px-0"
                                    >
                                        <div className="my-auto flex gap-4">
                                            <p className="text-sm font-medium text-blue-process">
                                                Unduh Format
                                            </p>
                                            <img
                                                src="/blue-download.svg"
                                                alt="Blue Download Icon"
                                                className="h-5 w-5"
                                            />
                                        </div>
                                    </FormSection>

                                    <form
                                        onSubmit={finishActivity}
                                        className="space-y-4"
                                        id="finish-activity"
                                    >
                                        <CustomCard className="space-y-4">
                                            <CustomTextarea
                                                labelID="implementation-result"
                                                inputID="implementation-result"
                                                labelName="Hasil Pelaksanaan"
                                                onChangeInput={(e) =>
                                                    setData(
                                                        'implementation_results',
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                            {data.documents.map(
                                                (document, index) => (
                                                    <div
                                                        key={document.app_id}
                                                        className="flex gap-2"
                                                    >
                                                        <CustomUploader
                                                            text="Dokumen pengajuan Kerja Sama"
                                                            info="Ukuran file maksimal 10MB, file yang dapat diupload, PDF/DOC"
                                                            accept=".pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                                                            onChange={(e) => {
                                                                handleDocumentChange(
                                                                    document.app_id,
                                                                    'file',
                                                                    e.target
                                                                        ?.files?.[0],
                                                                );
                                                            }}
                                                            data={document.file}
                                                        />
                                                        {index > 0 && (
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    removeDocument(
                                                                        document.app_id,
                                                                    )
                                                                }
                                                                className="my-auto"
                                                            >
                                                                Hapus
                                                            </button>
                                                        )}
                                                    </div>
                                                ),
                                            )}
                                            <div className="flex justify-end">
                                                <CustomButton
                                                    text="+Tambah Dokumen"
                                                    variant={'outline_ui'}
                                                    className="w-fit"
                                                    onClick={addDocument}
                                                />
                                            </div>
                                        </CustomCard>

                                        <FormSection
                                            name="Daftar Pekerjaan"
                                            className="px-0"
                                            useAnotherElement
                                        >
                                            <div className="my-auto flex gap-4">
                                                <button
                                                    type="button"
                                                    onClick={addWorkItem}
                                                >
                                                    <p className="text-sm font-medium text-blue-process">
                                                        + Tambah Pekerjaan
                                                    </p>
                                                </button>
                                            </div>
                                        </FormSection>

                                        {data.work_lists.map(
                                            (workItem, index) => (
                                                <div
                                                    key={workItem.app_id}
                                                    className="flex gap-2 px-1"
                                                >
                                                    <div className="flex w-full flex-col gap-2">
                                                        <p>
                                                            Work Item{' '}
                                                            {index + 1}
                                                        </p>
                                                        <div>
                                                            <Input
                                                                type="text"
                                                                id="document"
                                                                autoComplete="off"
                                                                className="w-full"
                                                                onChange={(e) =>
                                                                    handleWorkItemhange(
                                                                        workItem.app_id,
                                                                        'name',
                                                                        e.target
                                                                            .value,
                                                                    )
                                                                }
                                                            />
                                                        </div>
                                                    </div>

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            removeWorkItem(
                                                                workItem.app_id,
                                                            )
                                                        }
                                                        className="my-auto pt-4"
                                                    >
                                                        Hapus
                                                    </button>
                                                </div>
                                            ),
                                        )}

                                        <CustomButton
                                            text="Selesaikan Kegiatan"
                                            variant={'primary_ui'}
                                            onClick={() =>
                                                setOpenFinishConfirmation(true)
                                            }
                                            className="bg-dallas-green text-white hover:bg-dallas-green"
                                        />

                                        <Dialog
                                            open={openFinishConfirmation}
                                            onOpenChange={
                                                setOpenFinishConfirmation
                                            }
                                        >
                                            <DialogContent className="w-[400px] rounded-2xl border-none px-4 sm:max-w-[400px] [&>button]:hidden">
                                                <DialogHeader hidden>
                                                    <DialogTitle hidden />
                                                    <DialogDescription hidden />
                                                </DialogHeader>
                                                <form onSubmit={finishActivity}>
                                                    <div className="space-y-8">
                                                        <div className="flex flex-col items-center justify-center">
                                                            <img
                                                                src="/warning-dialog.svg"
                                                                alt="Warning Confirmation Icon"
                                                            />
                                                            <div className="space-y-3">
                                                                <p className="text-center font-medium text-meteorite">
                                                                    Selesaikan
                                                                    Kegiatan
                                                                </p>
                                                                <p className="text-center text-sm text-meteorite">
                                                                    Kemajuan
                                                                    pekerjaan
                                                                    pada
                                                                    kegiatan ini
                                                                    10%. Apakah
                                                                    Anda yakin
                                                                    ingin
                                                                    menyelesaikan
                                                                    kegiatan ini
                                                                    ?
                                                                </p>
                                                            </div>
                                                        </div>

                                                        <div className="flex w-full gap-2">
                                                            <CustomButton
                                                                text="Tidak"
                                                                variant="primary_ui"
                                                                type="button"
                                                                className="bg-mist-grey text-soft-gray hover:bg-mist-grey"
                                                                onClick={() =>
                                                                    setOpenFinishConfirmation(
                                                                        false,
                                                                    )
                                                                }
                                                            />
                                                            <CustomButton
                                                                text="Ya, Selesaikan"
                                                                variant="primary_ui"
                                                                type="submit"
                                                                form="finish-activity"
                                                                className="bg-dallas-green-hover text-white-mist hover:bg-dallas-green-hover"
                                                            />
                                                        </div>
                                                    </div>
                                                </form>
                                            </DialogContent>
                                        </Dialog>
                                    </form>
                                </div>
                            )}

                            {tab === 'pembayaran' && (
                                <div className="space-y-4">
                                    <FormSection
                                        name="Term Pembayaran"
                                        className="px-0"
                                    />

                                    {activity.paymentTerms?.map(
                                        (paymentTerm) => (
                                            <CustomCard
                                                key={paymentTerm.app_id}
                                            >
                                                <div
                                                    key={paymentTerm.app_id}
                                                    className="flex flex-col gap-6"
                                                >
                                                    <div className="flex justify-between">
                                                        <p className="my-auto">
                                                            {paymentTerm.name}
                                                        </p>
                                                        <CustomTag
                                                            classNames={`py-2 px-[15px] ${getPaymentStatusTag(
                                                                paymentTerm.status,
                                                            )}`}
                                                        >
                                                            <p className="text-sm">
                                                                {
                                                                    paymentTerm.status
                                                                }
                                                            </p>
                                                        </CustomTag>
                                                    </div>
                                                    <div className="grid grid-cols-2">
                                                        <div>
                                                            <p className="text-sm text-soft-gray">
                                                                Jumlah
                                                            </p>
                                                            <p className="font-medium text-meteorite">
                                                                {formatCurrency(
                                                                    Number(
                                                                        paymentTerm.amount,
                                                                    ),
                                                                )}
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <p className="text-sm text-soft-gray">
                                                                Jatuh Tempo
                                                            </p>
                                                            <p className="font-medium text-meteorite">
                                                                {new Date(
                                                                    `${paymentTerm.due_date}Z`,
                                                                ).toLocaleDateString()}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    {paymentTerm.status ===
                                                        'Belum Lunas' && (
                                                        <div>
                                                            <div className="w-fit">
                                                                <CustomButton
                                                                    text="Konfirmasi Pembayaran"
                                                                    variant={
                                                                        'outline_ui'
                                                                    }
                                                                    onClick={() => {
                                                                        setOpenConfirmation(
                                                                            true,
                                                                        );
                                                                        setPaymentDetail(
                                                                            paymentTerm,
                                                                        );

                                                                        if (
                                                                            paymentDetail
                                                                        ) {
                                                                            setPaymentData(
                                                                                'app_id',
                                                                                paymentDetail?.app_id as string,
                                                                            );
                                                                        }
                                                                    }}
                                                                    className="text-blue-process"
                                                                />
                                                            </div>
                                                            <Dialog
                                                                open={
                                                                    openConfirmation
                                                                }
                                                                onOpenChange={
                                                                    setOpenConfirmation
                                                                }
                                                            >
                                                                <DialogContent className="w-[400px] rounded-2xl border-none p-8 sm:max-w-[400px] [&>button]:hidden">
                                                                    <DialogHeader>
                                                                        <DialogTitle className="font-inter font-medium">
                                                                            Konfirmasi
                                                                            Pembayaran
                                                                        </DialogTitle>
                                                                        <DialogDescription
                                                                            hidden
                                                                        />
                                                                    </DialogHeader>
                                                                    <div className="space-y-8">
                                                                        <div className="space-y-4">
                                                                            <p className="font-quicksand font-bold">
                                                                                {
                                                                                    paymentDetail?.name
                                                                                }
                                                                            </p>

                                                                            <div className="space-y-8">
                                                                                <div>
                                                                                    <p className="text-soft-gray">
                                                                                        Jumlah
                                                                                        yang
                                                                                        harus
                                                                                        dibayarkan
                                                                                    </p>
                                                                                    <p className="font-medium text-meteorite">
                                                                                        {formatCurrency(
                                                                                            paymentDetail?.amount as number,
                                                                                        )}
                                                                                    </p>
                                                                                </div>
                                                                                <div className="grid grid-cols-2">
                                                                                    <div>
                                                                                        <p className="text-soft-gray">
                                                                                            Sisa
                                                                                            Pembayaran
                                                                                        </p>
                                                                                        <p className="font-medium text-meteorite">
                                                                                            {formatCurrency(
                                                                                                activity.remaining_payment,
                                                                                            )}
                                                                                        </p>
                                                                                    </div>
                                                                                    <div>
                                                                                        <p className="text-soft-gray">
                                                                                            Jatuh
                                                                                            Tempo
                                                                                        </p>
                                                                                        <p className="font-medium text-meteorite">
                                                                                            {formatDate(
                                                                                                paymentTerm.due_date,
                                                                                                {
                                                                                                    dateStyle:
                                                                                                        'medium',
                                                                                                },
                                                                                            )}
                                                                                        </p>
                                                                                    </div>
                                                                                </div>
                                                                            </div>

                                                                            <form
                                                                                className="space-y-8"
                                                                                id="payment-form"
                                                                                onSubmit={
                                                                                    updatePaymentTerm
                                                                                }
                                                                            >
                                                                                <input
                                                                                    type="hidden"
                                                                                    name="app_id"
                                                                                    value={
                                                                                        paymentDetail?.app_id
                                                                                    }
                                                                                />
                                                                                <CustomCurrencyInput
                                                                                    labelID="paid-amount"
                                                                                    inputID="paid-amount"
                                                                                    labelName="Nominal"
                                                                                    onValueChange={(
                                                                                        e,
                                                                                    ) =>
                                                                                        setPaymentData(
                                                                                            'nominal',
                                                                                            e as string,
                                                                                        )
                                                                                    }
                                                                                />
                                                                                <CustomUploader
                                                                                    text="Unggah Bukti Pembayaran"
                                                                                    info="Ukuran file maksimal 10MB, file yang dapat diupload, PDF/DOC"
                                                                                    onChange={(
                                                                                        e,
                                                                                    ) => {
                                                                                        const file =
                                                                                            e
                                                                                                .target
                                                                                                ?.files?.[0];
                                                                                        const maximumSize = 5242880; // 5MB
                                                                                        if (
                                                                                            file &&
                                                                                            file.size >
                                                                                                maximumSize
                                                                                        ) {
                                                                                            e.target.value =
                                                                                                '';
                                                                                            return;
                                                                                        }
                                                                                        setPaymentData(
                                                                                            'proof_of_payment',
                                                                                            file,
                                                                                        );
                                                                                    }}
                                                                                    data={
                                                                                        paymentData.proof_of_payment
                                                                                    }
                                                                                    accept="image/jpeg,image/png"
                                                                                />

                                                                                <div className="flex w-full gap-2">
                                                                                    <CustomButton
                                                                                        text="Batal"
                                                                                        variant="primary_ui"
                                                                                        type="button"
                                                                                        onClick={() => {
                                                                                            setOpenConfirmation(
                                                                                                false,
                                                                                            );
                                                                                            resetPaymentData();
                                                                                        }}
                                                                                        className="bg-mist-grey text-soft-gray hover:bg-mist-grey"
                                                                                    />
                                                                                    <CustomButton
                                                                                        text="Ya, Simpan"
                                                                                        variant="primary_ui"
                                                                                        type="submit"
                                                                                        form="payment-form"
                                                                                        className="bg-dallas-green-hover hover:bg-dallas-green-hover"
                                                                                    />
                                                                                </div>
                                                                            </form>
                                                                        </div>
                                                                    </div>
                                                                </DialogContent>
                                                            </Dialog>
                                                        </div>
                                                    )}
                                                </div>
                                            </CustomCard>
                                        ),
                                    )}
                                </div>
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

        // <div>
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
        // </div>
    );
}
