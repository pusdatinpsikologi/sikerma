import { useDebounce } from '@/hooks/use-debounce';
import MobileLayout from '@/layouts/mobile-layout';
import type { ProposalSubmission, SharedInterface } from '@/types';
import { Form, Link, router, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import CustomButton from './custom-button';
import CustomCard from './custom-card';
import CustomCurrencyInput from './custom-currency-input';
import CustomDatepicker from './custom-datepicker';
import CustomHeader from './custom-header';
import CustomLabelInput from './custom-label-input';
import CustomSelectbox from './custom-selectbox';
import CustomTextarea from './custom-textarea';
import CustomUploader from './custom-uploader';
import FormSection from './form-section';
import { Checkbox } from './ui/checkbox';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from './ui/dialog';
import { Label } from './ui/label';

export default function ProposalSubmissionForm() {
    const [open, setOpen] = useState(false);
    const [openPartnerDialog, setOpenPartnerDialog] = useState(false);
    const [openPartnerForm, setOpenPartnerForm] = useState(false);
    const [openPICList, setOpenPICList] = useState(false);
    const [openPICForm, setOpenPICForm] = useState(false);
    const [partnerID, setPartnerID] = useState('');
    const { partner_list, partner_pic } = usePage<SharedInterface>().props;

    const debounceSeach = useDebounce((query: string) => {
        router.get(
            '/proposal-submission/add',
            { search: query || undefined },
            { preserveState: true, preserveScroll: true },
        );
    }, 300);

    const { data, setData, errors, post } = useForm<ProposalSubmission>({
        cooperation_area: '',
        cooperation_activity: '',
        submission_response_deadline: undefined,
        cooperation_name: '',
        partner_type: '',
        partner_name: '',
        partner_pic_name: '',
        partner_pic_occupation: '',
        partner_pic_email: '',
        partner_pic_phone_number: '',
        cooperation_scope: '',
        cooperation_period_in_numeric: '',
        cooperation_period_in_text: '',
        funding_type: '',
        cooperation_value: '',
        documents: undefined,
        draft_contract: undefined,
        contract_type: '',
        attachments: undefined,
        partner_id: undefined,
        partners: [],
    });

    const activity_lists = [
        {
            app_id: '1',
            name: 'Penelitian',
            type: 'academic',
        },
        {
            app_id: '2',
            name: 'Praktek Psikolog',
            type: 'academic',
        },
        {
            app_id: '3',
            name: 'Magang',
            type: 'academic',
        },
        {
            app_id: '4',
            name: 'Dosen Tamu',
            type: 'academic',
        },
        {
            app_id: '5',
            name: 'Penelitian Berbayar',
            type: 'non-academic',
        },
        {
            app_id: '6',
            name: 'Sponsorship',
            type: 'non-academic',
        },
        {
            app_id: '7',
            name: 'Assessment',
            type: 'non-academic',
        },
        {
            app_id: '8',
            name: 'Penyewaan',
            type: 'non-academic',
        },
        {
            app_id: '9',
            name: 'Renovasi',
            type: 'non-academic',
        },
        {
            app_id: '10',
            name: 'Aktivitas Lainnya',
            type: 'other',
        },
    ];

    const [activities, setActivities] = useState(activity_lists);

    const partner_type = [
        {
            app_id: '1',
            name: 'Institusi Pendidikan',
            type: 'partner-type',
        },
        {
            app_id: '2',
            name: 'Pemerintah',
            type: 'partner-type',
        },
        {
            app_id: '3',
            name: 'BUMN',
            type: 'partner-type',
        },
        {
            app_id: '4',
            name: 'Swasta',
            type: 'partner-type',
        },
        {
            app_id: '5',
            name: 'Individu',
            type: 'partner-type',
        },
    ];

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        post('/proposal-submission/submit', {
            preserveScroll: true,
            preserveState: true,
        });
    }

    return (
        <div>
            <MobileLayout>
                <div className="relative top-10 z-20 flex items-center justify-center lg:hidden">
                    <div className="flex w-full flex-col items-center justify-center gap-6 overflow-y-auto pb-10">
                        <CustomHeader
                            name="Pengajuan"
                            path="/cooperative-contract"
                        />
                        <form className="w-full space-y-6" onSubmit={submit}>
                            {/* COOPERATION INFORMATION ========================================================================== */}
                            <FormSection name="Informasi Kerja Sama" />
                            <div className="space-y-6 px-8">
                                <CustomLabelInput
                                    labelID="cooperation-name"
                                    labelName="Perihal Kerja Sama"
                                    inputID="cooperation-name"
                                    onChangeInput={(e) =>
                                        setData(
                                            'cooperation_name',
                                            e.target.value,
                                        )
                                    }
                                >
                                    {errors.cooperation_name && (
                                        <p className="text-xs text-red-500">
                                            silahkan isi
                                        </p>
                                    )}
                                </CustomLabelInput>

                                <div className="flex w-full gap-8">
                                    <CustomSelectbox
                                        labelID="cooperation-area"
                                        labelName="Area Kerja Sama"
                                        selectID="cooperation-area"
                                        onValueChange={(e) => {
                                            setData('cooperation_area', e);
                                            if (e === 'Akademik') {
                                                setActivities(
                                                    activity_lists.filter(
                                                        (activity) =>
                                                            activity.type ===
                                                                'academic' ||
                                                            activity.type ===
                                                                'other',
                                                    ),
                                                );
                                            } else {
                                                setActivities(
                                                    activity_lists.filter(
                                                        (activity) =>
                                                            activity.type ===
                                                                'non-academic' ||
                                                            activity.type ===
                                                                'other',
                                                    ),
                                                );
                                            }
                                        }}
                                        defaultValue={data.cooperation_area}
                                        items={[
                                            {
                                                app_id: '1',
                                                name: 'Non Akademik',
                                                type: 'cooperation-area',
                                            },
                                            {
                                                app_id: '2',
                                                name: 'Akademik',
                                                type: 'cooperation-area',
                                            },
                                        ]}
                                    >
                                        {errors.cooperation_area && (
                                            <p className="text-xs text-red-500">
                                                silahkan pilih
                                            </p>
                                        )}
                                    </CustomSelectbox>

                                    <CustomSelectbox
                                        labelID="cooperation-activity"
                                        labelName="Aktifitas"
                                        selectID="cooperation-activity"
                                        onValueChange={(e) => {
                                            setData('cooperation_activity', e);
                                        }}
                                        defaultValue={data.cooperation_activity}
                                        items={activities}
                                        disabled={data.cooperation_area === ''}
                                    >
                                        {errors.cooperation_activity && (
                                            <p className="text-xs text-red-500">
                                                silahkan pilih
                                            </p>
                                        )}
                                    </CustomSelectbox>
                                </div>

                                <CustomDatepicker
                                    labelID="submission-response-deadline"
                                    labelName="Tenggat Usulan"
                                    open={open}
                                    setOpen={setOpen}
                                    dateID="submission-response-deadline"
                                    useDefaultIcon={false}
                                    dateName={
                                        data.submission_response_deadline
                                            ? typeof data.submission_response_deadline ===
                                              'string'
                                                ? data.submission_response_deadline
                                                : (
                                                      data.submission_response_deadline as Date
                                                  ).toLocaleDateString()
                                            : 'Pilih Tanggal'
                                    }
                                    selected={
                                        typeof data.submission_response_deadline ===
                                        'string'
                                            ? data.submission_response_deadline
                                                ? new Date(
                                                      data.submission_response_deadline,
                                                  )
                                                : undefined
                                            : data.submission_response_deadline
                                    }
                                    onSelect={(date) => {
                                        setData(
                                            'submission_response_deadline',
                                            date,
                                        );
                                        setOpen(false);
                                    }}
                                >
                                    {errors.submission_response_deadline && (
                                        <p className="text-xs text-red-500">
                                            silahkan pilih
                                        </p>
                                    )}
                                </CustomDatepicker>

                                <CustomTextarea
                                    labelID="cooperation-scope"
                                    labelName="Ruang Lingkup"
                                    inputID="cooperation-scope"
                                    onChangeInput={(e) =>
                                        setData(
                                            'cooperation_scope',
                                            e.target.value,
                                        )
                                    }
                                >
                                    {errors.cooperation_scope && (
                                        <p className="text-xs text-red-500">
                                            silahkan isi
                                        </p>
                                    )}
                                </CustomTextarea>
                            </div>

                            {/* PARTNER INFORMATION ========================================================================== */}
                            <FormSection name="Mitra" />
                            <div className="space-y-6 px-8">
                                <CustomSelectbox
                                    labelID="partner-type"
                                    labelName="Jenis Mitra"
                                    selectID="partner-type"
                                    onValueChange={(e) => {
                                        setData('partner_type', e);
                                    }}
                                    defaultValue={data.partner_type}
                                    items={partner_type}
                                />
                                <div className="flex w-full flex-col gap-2">
                                    <Label
                                        htmlFor="partner-name"
                                        className="text-xs text-soft-gray"
                                    >
                                        Nama Mitra/Organisasi
                                    </Label>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setOpenPartnerDialog(true)
                                        }
                                        className="flex justify-between border-b-2 p-2 text-left text-sm"
                                    >
                                        <p>
                                            {data.partners &&
                                            data.partners.length === 0
                                                ? 'Pilih Mitra'
                                                : partner_list.find(
                                                      (partner) =>
                                                          partner.partner_id ===
                                                          data.partners[0]
                                                              .partner_id,
                                                  )?.name}
                                        </p>
                                        <img
                                            src="/chevron-down.svg"
                                            alt="Chevron Down"
                                            className="h-3 w-3"
                                        />
                                    </button>
                                </div>
                                {data.partners &&
                                    data?.partners?.length > 0 && (
                                        <div className="flex flex-col gap-3">
                                            {data.partners.map((partner) => (
                                                <CustomCard
                                                    key={partner.pic_id}
                                                    className="font-inter"
                                                >
                                                    <div className="flex flex-col gap-2">
                                                        <div>
                                                            <Label className="text-xs text-soft-gray">
                                                                Mitra PIC
                                                            </Label>
                                                            <p className="text-sm">
                                                                {
                                                                    partner.pic_name
                                                                }
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <Label className="text-xs text-soft-gray">
                                                                Email
                                                            </Label>
                                                            <p className="text-sm">
                                                                {partner.email}
                                                            </p>
                                                        </div>
                                                        <div className="flex w-full flex-wrap gap-16">
                                                            <div>
                                                                <Label className="text-xs text-soft-gray">
                                                                    Kontak PIC
                                                                </Label>
                                                                <p className="text-sm">
                                                                    {
                                                                        partner.pic_phone_number
                                                                    }
                                                                </p>
                                                            </div>
                                                            <div>
                                                                <Label className="text-xs text-soft-gray">
                                                                    Jabatan
                                                                </Label>
                                                                <p className="text-sm">
                                                                    {
                                                                        partner.pic_occupation
                                                                    }
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </CustomCard>
                                            ))}
                                        </div>
                                    )}
                                <CustomButton
                                    text="+ Tambah/Ganti PIC"
                                    onClick={() => {
                                        router.get(
                                            '/proposal-submission/add',
                                            {
                                                partner_id: partnerID,
                                            },
                                            {
                                                preserveScroll: true,
                                                preserveState: true,
                                                onSuccess: () => {
                                                    router.reload({
                                                        only: ['partner_pic'],
                                                    });
                                                },
                                            },
                                        );
                                        setOpenPICList(true);
                                    }}
                                    variant="outline_ui"
                                    disabled={
                                        data.partners === undefined ||
                                        data.partners.length === 0
                                    }
                                />
                            </div>

                            <FormSection name="Rencana Pelaksanaan" />
                            <div className="space-y-6 px-8">
                                <div className="flex gap-4">
                                    <CustomLabelInput
                                        labelID="cooperation-period-numeric"
                                        labelName="Periode"
                                        inputID="cooperation-period-numeric"
                                        onChangeInput={(e) =>
                                            setData(
                                                'cooperation_period_in_numeric',
                                                e.target.value,
                                            )
                                        }
                                    >
                                        {errors.cooperation_period_in_numeric && (
                                            <p className="text-xs text-red-500">
                                                silahkan isi
                                            </p>
                                        )}
                                    </CustomLabelInput>

                                    <CustomSelectbox
                                        labelID="cooperation-period-text"
                                        labelName="Periode"
                                        selectID="cooperation-period-text"
                                        items={[
                                            {
                                                app_id: '1',
                                                name: 'Bulan',
                                                type: 'cooperation-period-text',
                                            },
                                            {
                                                app_id: '2',
                                                name: 'Tahun',
                                                type: 'cooperation-period-text',
                                            },
                                        ]}
                                        onValueChange={(e) => {
                                            setData(
                                                'cooperation_period_in_text',
                                                e,
                                            );
                                        }}
                                        hidden
                                        className="mt-[13px]"
                                    >
                                        {errors.cooperation_period_in_text && (
                                            <p className="text-xs text-red-500">
                                                silahkan pilih
                                            </p>
                                        )}
                                    </CustomSelectbox>
                                </div>
                                <CustomSelectbox
                                    labelID="fund-type"
                                    labelName="Jenis Pendanaan"
                                    selectID="fund-type"
                                    items={[
                                        {
                                            app_id: '1',
                                            name: 'Nominal',
                                            type: 'fund-type',
                                        },
                                        {
                                            app_id: '2',
                                            name: 'Non Nominal',
                                            type: 'fund-type',
                                        },
                                    ]}
                                    onValueChange={(e) => {
                                        setData('funding_type', e);
                                        if (e === 'Non Nominal') {
                                            setData('cooperation_value', '');
                                        }
                                    }}
                                >
                                    {errors.funding_type && (
                                        <p className="text-xs text-red-500">
                                            silahkan pilih
                                        </p>
                                    )}
                                </CustomSelectbox>

                                {data.funding_type === 'Nominal' && (
                                    <CustomCurrencyInput
                                        labelID="cooperation-value"
                                        labelName="Nilai Kerja Sama"
                                        inputID="cooperation-value"
                                        onValueChange={(e) =>
                                            setData(
                                                'cooperation_value',
                                                e as string,
                                            )
                                        }
                                        defaultValue={data.cooperation_value}
                                    >
                                        {errors.cooperation_value && (
                                            <p className="text-xs text-red-500">
                                                silahkan isi
                                            </p>
                                        )}
                                    </CustomCurrencyInput>
                                )}
                            </div>

                            <FormSection name="Dokumen Pendukung" />
                            <div className="space-y-6 px-8">
                                <CustomUploader
                                    text="Dokumen pengajuan Kerja Sama"
                                    info="Ukuran file maksimal 10MB, file yang dapat diupload, PDF/DOC"
                                    accept=".pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                                    onChange={(e) => {
                                        const file = e.target?.files?.[0];
                                        const maximumSize = 10485760; // 10MB
                                        if (file && file.size > maximumSize) {
                                            e.target.value = '';
                                            return;
                                        }
                                        setData('documents', file);
                                    }}
                                    data={data.documents}
                                >
                                    {errors.documents && (
                                        <p className="text-xs text-red-500">
                                            silahkan pilih
                                        </p>
                                    )}
                                </CustomUploader>

                                <CustomUploader
                                    text="Draft Kontrak"
                                    info="Ukuran file maksimal 10MB, file yang dapat diupload, PDF/DOC"
                                    accept=".pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                                    onChange={(e) => {
                                        const file = e.target?.files?.[0];
                                        const maximumSize = 10485760; // 10MB
                                        if (file && file.size > maximumSize) {
                                            e.target.value = '';
                                            return;
                                        }
                                        setData('draft_contract', file);
                                    }}
                                    data={data.draft_contract}
                                />
                                <CustomSelectbox
                                    labelID="contract-type"
                                    labelName="Jenis kontrak"
                                    selectID="contract-type"
                                    onValueChange={(e) => {
                                        setData('contract_type', e);
                                    }}
                                    defaultValue={data.contract_type}
                                    items={[
                                        {
                                            app_id: '1',
                                            name: 'MoU',
                                            type: 'contract-type',
                                        },
                                        {
                                            app_id: '2',
                                            name: 'PKS',
                                            type: 'contract-type',
                                        },
                                    ]}
                                >
                                    {errors.contract_type && (
                                        <p className="text-xs text-red-500">
                                            silahkan pilih
                                        </p>
                                    )}
                                </CustomSelectbox>
                                <CustomUploader
                                    text="Lampiran"
                                    info="Ukuran file maksimal 10MB, file yang dapat diupload, PDF/DOC"
                                    accept=".pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                                    onChange={(e) => {
                                        const file = e.target?.files?.[0];
                                        const maximumSize = 10485760; // 10MB
                                        if (file && file.size > maximumSize) {
                                            e.target.value = '';
                                            return;
                                        }
                                        setData('attachments', file);
                                    }}
                                    data={data.attachments}
                                />
                                <div className="flex flex-col items-center justify-center gap-4 pt-4">
                                    <CustomButton
                                        text="Simpan Pengajuan"
                                        variant="primary_ui"
                                        type="submit"
                                        className="w-[230px] bg-dallas-green hover:bg-dallas-green"
                                    />
                                    <Link href="/cooperative-contract">
                                        <CustomButton
                                            text="Batalkan"
                                            variant="primary_ui"
                                            type="button"
                                            className="w-[230px] bg-white text-warm-red hover:bg-white"
                                        />
                                    </Link>
                                </div>
                            </div>
                        </form>

                        {/* ============================= LIST OF PARTNERS DIALOG ============================= */}
                        <Dialog
                            open={openPartnerDialog}
                            onOpenChange={setOpenPartnerDialog}
                        >
                            <DialogContent className="w-[350px] rounded-2xl border-none p-0 sm:max-w-[350px] [&>button]:hidden">
                                <DialogHeader>
                                    <DialogTitle hidden />
                                    <DialogDescription hidden />
                                </DialogHeader>
                                <div className="flex flex-col gap-4 px-2">
                                    <div className="relative px-4">
                                        <img
                                            src="/search.svg"
                                            alt="Search Icon"
                                            className="absolute top-3 left-6 w-4"
                                        />
                                        <input
                                            id="search-partner"
                                            type="text"
                                            placeholder="Cari Mitra"
                                            autoComplete="false"
                                            onChange={(e) => {
                                                debounceSeach(e.target.value);
                                            }}
                                            className="w-full rounded-[30px] border-0 border-none bg-grey-ui px-8 py-2 font-inter placeholder:text-sm focus-visible:ring-2 focus-visible:ring-blue-ui focus-visible:outline-none"
                                        />
                                    </div>
                                    <div>
                                        {partner_list.length > 0 ? (
                                            partner_list.map((partner) => (
                                                <div
                                                    key={partner.partner_id}
                                                    className="flex rounded-[6px] hover:bg-slate-divide-100"
                                                >
                                                    {data.partners.length > 0 &&
                                                        partner.partner_id ===
                                                            data?.partners?.[0]
                                                                .partner_id && (
                                                            <div className="my-auto pl-2">
                                                                <img
                                                                    src="/check.svg"
                                                                    alt="Check Icon"
                                                                    className="my-auto h-4 w-4"
                                                                />
                                                            </div>
                                                        )}
                                                    <button
                                                        type="button"
                                                        className={`w-full cursor-pointer ${data.partners.length > 0 && partner.partner_id === data?.partners?.[0]?.partner_id ? 'px-2' : 'px-8'} py-1 text-left`}
                                                        onClick={() => {
                                                            setData(
                                                                'partners',
                                                                [
                                                                    {
                                                                        partner_id:
                                                                            partner.partner_id,
                                                                        pic_id: partner.pic_id,
                                                                        email: partner.email,
                                                                        pic_occupation:
                                                                            partner.pic_occupation,
                                                                        pic_phone_number:
                                                                            partner.pic_phone_number,
                                                                        pic_name:
                                                                            partner.pic_name,
                                                                    },
                                                                ],
                                                            );
                                                            setPartnerID(
                                                                partner.partner_id,
                                                            );
                                                            setData(
                                                                'partner_id',
                                                                partner.pic_id,
                                                            );
                                                            setOpenPartnerDialog(
                                                                false,
                                                            );
                                                        }}
                                                    >
                                                        {partner.name}
                                                    </button>
                                                </div>
                                            ))
                                        ) : (
                                            <p>Daftar Mitra belum tersedia</p>
                                        )}
                                    </div>
                                </div>
                                <DialogFooter
                                    className="cursor-pointer rounded-br-2xl rounded-bl-2xl bg-blue-ui py-3 pl-8 font-inter text-sm text-white"
                                    onClick={() => {
                                        setOpenPartnerDialog(false);
                                        setOpenPartnerForm(true);
                                    }}
                                >
                                    + DAFTARKAN MITRA BARU
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>

                        {/* ============================= CREATE PARTNER DIALOG ============================= */}
                        <Dialog
                            open={openPartnerForm}
                            onOpenChange={setOpenPartnerForm}
                        >
                            <DialogContent className="w-[400px] rounded-2xl border-none px-4 sm:max-w-[400px] [&>button]:hidden">
                                <DialogHeader>
                                    <DialogTitle className="font-inter font-medium">
                                        Mitra Baru
                                    </DialogTitle>
                                    <DialogDescription hidden />
                                </DialogHeader>
                                <Form
                                    className="space-y-4 px-6"
                                    action="/proposal-submission/add"
                                    method="post"
                                    transform={(data) => ({
                                        ...data,
                                        partner_id: partnerID,
                                        is_pic: false,
                                    })}
                                    onSuccess={() => {
                                        router.reload({
                                            only: ['partner_list'],
                                        });
                                        setOpenPartnerForm(false);
                                        setOpenPartnerDialog(true);
                                    }}
                                    options={{
                                        preserveScroll: true,
                                        preserveState: true,
                                    }}
                                    resetOnSuccess
                                >
                                    <CustomSelectbox
                                        labelID="partner-type"
                                        labelName="Jenis Mitra"
                                        selectID="partner-type"
                                        name="category"
                                        items={partner_type}
                                    />
                                    <CustomLabelInput
                                        labelID="partner-name"
                                        labelName="Nama Mitra / Organisasi"
                                        inputID="partner-name"
                                        name="name"
                                    />
                                    <CustomLabelInput
                                        labelID="partner-address"
                                        labelName="Alamat"
                                        inputID="partner-address"
                                        name="address"
                                    />
                                    <CustomLabelInput
                                        labelID="partner-pic-name"
                                        labelName="Nama Mitra PIC"
                                        inputID="partner-pic-name"
                                        name="pic_name"
                                    />
                                    <CustomLabelInput
                                        labelID="partner-pic-email"
                                        labelName="Email"
                                        inputID="partner-pic-email"
                                        name="email"
                                        type="email"
                                    />
                                    <div className="flex max-w-80 gap-4">
                                        <CustomLabelInput
                                            labelID="partner-pic-occupation"
                                            labelName="Jabatan"
                                            inputID="partner-pic-occupation"
                                            name="pic_occupation"
                                            className="w-full"
                                        />
                                        <CustomLabelInput
                                            labelID="partner-pic-phone-number"
                                            labelName="No Kontak"
                                            inputID="partner-pic-phone-number"
                                            name="pic_phone_number"
                                            className="w-full"
                                        />
                                    </div>
                                    <CustomUploader
                                        text="Logo Mitra"
                                        info="Ukuran file maksimal 1MB, file yang dapat diupload PNG/JPG"
                                        accept="image/jpg, image/jpeg, image/png"
                                    />
                                    <div className="flex gap-4 pt-4">
                                        <CustomButton
                                            text="Batal"
                                            variant="secondary_ui"
                                            onClick={() => {
                                                setOpenPartnerForm(false);
                                                setOpenPartnerDialog(true);
                                            }}
                                        />
                                        <CustomButton
                                            text="Simpan"
                                            variant="primary_ui"
                                            type="submit"
                                        />
                                    </div>
                                </Form>
                            </DialogContent>
                        </Dialog>

                        {/* ============================= LIST OF PARTNER PIC DIALOG ============================= */}
                        <Dialog
                            open={openPICList}
                            onOpenChange={setOpenPICList}
                        >
                            <DialogContent className="max-h-[550px] w-[400px] overflow-y-auto rounded-2xl border-none sm:max-w-[400px] [&>button]:hidden">
                                <DialogHeader>
                                    <DialogTitle className="font-inter font-medium">
                                        Daftar PIC
                                    </DialogTitle>
                                    <DialogDescription hidden />
                                </DialogHeader>

                                {partner_pic && partner_pic?.length > 0 && (
                                    <div className="space-y-4">
                                        {partner_pic.map((partner) => (
                                            <Label
                                                className="flex gap-3 rounded-[15px] bg-white p-3 px-[23px] py-[17px] font-inter shadow-card hover:bg-accent/50 has-[[aria-checked=true]]:border has-[[aria-checked=true]]:border-blue-ui has-[[aria-checked=true]]:bg-blue-light"
                                                key={partner.pic_id}
                                            >
                                                <div className="flex w-full flex-col gap-2">
                                                    <div>
                                                        <Label className="text-xs text-soft-gray">
                                                            Mitra PIC
                                                        </Label>
                                                        <p className="text-sm">
                                                            {partner.pic_name}
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <Label className="text-xs text-soft-gray">
                                                            Email
                                                        </Label>
                                                        <p className="text-sm">
                                                            {partner.email}
                                                        </p>
                                                    </div>
                                                    <div className="flex w-full flex-wrap gap-16">
                                                        <div>
                                                            <Label className="text-xs text-soft-gray">
                                                                Kontak PIC
                                                            </Label>
                                                            <p className="text-sm">
                                                                {
                                                                    partner.pic_phone_number
                                                                }
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <Label className="text-xs text-soft-gray">
                                                                Jabatan
                                                            </Label>
                                                            <p className="text-sm">
                                                                {
                                                                    partner.pic_occupation
                                                                }
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <Checkbox
                                                    id={partner.partner_id}
                                                    defaultChecked={
                                                        data.partners.filter(
                                                            (p) =>
                                                                p.pic_id ===
                                                                partner.pic_id,
                                                        ).length > 0
                                                    }
                                                    onCheckedChange={(e) => {
                                                        const currentPartner =
                                                            data.partners ?? [];
                                                        if (e) {
                                                            setData(
                                                                'partners',
                                                                [
                                                                    ...currentPartner,
                                                                    partner,
                                                                ],
                                                            );
                                                        } else {
                                                            setData(
                                                                'partners',
                                                                currentPartner.filter(
                                                                    (p) =>
                                                                        p.pic_id !==
                                                                        partner.pic_id,
                                                                ),
                                                            );
                                                        }
                                                    }}
                                                    className="h-[32px] w-[32px] rounded-full data-[state=checked]:border-blue-ui data-[state=checked]:bg-blue-ui data-[state=checked]:text-white"
                                                />
                                            </Label>
                                        ))}
                                    </div>
                                )}
                                <div className="space-y-4">
                                    <CustomButton
                                        text="+ Tambah PIC Baru"
                                        onClick={() => {
                                            setOpenPICList(false);
                                            setOpenPICForm(true);
                                        }}
                                        variant="primary_ui"
                                    />
                                </div>
                            </DialogContent>
                        </Dialog>

                        {/* ============================= CREATE PIC DIALOG ============================= */}
                        <Dialog
                            open={openPICForm}
                            onOpenChange={setOpenPICForm}
                        >
                            <DialogContent className="w-[400px] rounded-2xl border-none px-4 sm:max-w-[400px] [&>button]:hidden">
                                <DialogHeader>
                                    <DialogTitle className="font-inter font-medium">
                                        Tambah PIC Baru
                                    </DialogTitle>
                                    <DialogDescription hidden />
                                </DialogHeader>
                                <Form
                                    className="space-y-4 px-6"
                                    action="/proposal-submission/add"
                                    method="post"
                                    transform={(data) => ({
                                        ...data,
                                        partner_id: partnerID,
                                        is_pic: true,
                                    })}
                                    onSuccess={() => {
                                        router.reload({
                                            only: ['partner_pic'],
                                        });
                                        setOpenPICForm(false);
                                        setOpenPICList(true);
                                    }}
                                    options={{
                                        preserveScroll: true,
                                        preserveState: true,
                                    }}
                                    resetOnSuccess
                                >
                                    <CustomLabelInput
                                        labelID="pic-name"
                                        labelName="Nama Mitra PIC"
                                        inputID="pic-name"
                                        name="name"
                                    />
                                    <CustomLabelInput
                                        labelID="pic-email"
                                        labelName="Email"
                                        inputID="pic-email"
                                        name="email"
                                        type="email"
                                    />
                                    <CustomLabelInput
                                        labelID="pic-occupation"
                                        labelName="Jabatan"
                                        inputID="pic-occupation"
                                        name="occupation"
                                    />
                                    <CustomLabelInput
                                        labelID="pic-phone-number"
                                        labelName="No Kontak"
                                        inputID="pic-phone-number"
                                        name="phone_number"
                                    />
                                    <div className="flex gap-4 pt-4">
                                        <CustomButton
                                            text="Batal"
                                            variant="secondary_ui"
                                            onClick={() => {
                                                setOpenPICForm(false);
                                                setOpenPICList(true);
                                            }}
                                        />
                                        <CustomButton
                                            text="Simpan"
                                            variant="primary_ui"
                                            type="submit"
                                        />
                                    </div>
                                </Form>
                            </DialogContent>
                        </Dialog>
                    </div>
                </div>
            </MobileLayout>

            {/* <DesktopLayout>
                <form className="space-y-4" onSubmit={submit}>
                    <div className="flex gap-4">
                        <div>
                            <Label htmlFor="cooperation-area">
                                Area Kerja Sama
                            </Label>
                            <Select
                                onValueChange={(e) => {
                                    setData('cooperation_area', e);
                                }}
                                defaultValue={data.cooperation_area}
                            >
                                <SelectTrigger className="w-[180px]">
                                    <SelectValue placeholder="Pilih" />
                                </SelectTrigger>
                                <SelectContent id="cooperation-area">
                                    <SelectGroup>
                                        <SelectItem value="Non Akademik">
                                            Non Akademik
                                        </SelectItem>
                                        <SelectItem value="Akademik">
                                            Akademik
                                        </SelectItem>
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </div>
                        <div>
                            <Label htmlFor="cooperation-activity">
                                Aktivitas
                            </Label>
                            <Select
                                onValueChange={(e) => {
                                    setData('cooperation_activity', e);
                                }}
                                defaultValue={data.cooperation_activity}
                            >
                                <SelectTrigger className="w-[180px]">
                                    <SelectValue placeholder="Pilih" />
                                </SelectTrigger>
                                <SelectContent id="cooperation-activity">
                                    <SelectGroup>
                                        {activities.map((activity) => (
                                            <SelectItem
                                                value={activity.name}
                                                key={activity.id}
                                            >
                                                {activity.name}
                                            </SelectItem>
                                        ))}
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="flex flex-col gap-1">
                            <Label
                                htmlFor="submission-response-deadline"
                                className="pt-1"
                            >
                                Tenggat Usulan
                            </Label>
                            <Popover open={open} onOpenChange={setOpen}>
                                <PopoverTrigger asChild>
                                    <Button
                                        variant="outline"
                                        id="date"
                                        className="w-48 justify-between font-normal"
                                    >
                                        {data.submission_response_deadline
                                            ? typeof data.submission_response_deadline ===
                                              'string'
                                                ? data.submission_response_deadline
                                                : (
                                                      data.submission_response_deadline as Date
                                                  ).toLocaleDateString()
                                            : 'Pilih Tanggal'}
                                        <ChevronDownIcon />
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent
                                    className="w-auto overflow-hidden p-0"
                                    align="start"
                                >
                                    <Calendar
                                        mode="single"
                                        selected={
                                            typeof data.submission_response_deadline ===
                                            'string'
                                                ? data.submission_response_deadline
                                                    ? new Date(
                                                          data.submission_response_deadline,
                                                      )
                                                    : undefined
                                                : data.submission_response_deadline
                                        }
                                        onSelect={(date) => {
                                            setData(
                                                'submission_response_deadline',
                                                date,
                                            );
                                            setOpen(false);
                                        }}
                                        captionLayout="dropdown"
                                    />
                                </PopoverContent>
                            </Popover>
                        </div>
                    </div>
                    <div>
                        <Label htmlFor="cooperation-name">
                            Perihal Kerja Sama
                        </Label>
                        <Input
                            type="text"
                            id="cooperation-name"
                            onChange={(e) =>
                                setData('cooperation_name', e.target.value)
                            }
                        />
                    </div>
                    <div>
                        <Label htmlFor="cooperation-scope">Ruang Lingkup</Label>
                        <Textarea
                            id="cooperation-scope"
                            onChange={(e) =>
                                setData('cooperation_scope', e.target.value)
                            }
                        />
                    </div>
                    <div>
                        <Label htmlFor="partner-type">Jenis Mitra</Label>
                        <Select
                            onValueChange={(e) => setData('partner_type', e)}
                        >
                            <SelectTrigger className="w-full">
                                <SelectValue placeholder="Pilih" />
                            </SelectTrigger>
                            <SelectContent id="partner-type">
                                <SelectGroup>
                                    <SelectItem value="Institusi Pendidikan">
                                        Institusi Pendidikan
                                    </SelectItem>
                                    <SelectItem value="Pemerintah">
                                        Pemerintah
                                    </SelectItem>
                                    <SelectItem value="BUMN">BUMN</SelectItem>
                                    <SelectItem value="Swasta">
                                        Swasta
                                    </SelectItem>
                                    <SelectItem value="Individu">
                                        Individu
                                    </SelectItem>
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </div>
                    <div>
                        <Label htmlFor="partner-name">
                            Nama Mitra/Organisasi
                        </Label>
                        <Select
                            onValueChange={(e) => {
                                setData('partner_name', e);
                                const firstPIC = partner_list.find(
                                    (partner) => partner.app_id === e,
                                );
                                setData('partner_id', firstPIC?.app_id ?? '');
                                setData(
                                    'partner_pic_name',
                                    firstPIC?.pic_name ?? '',
                                );
                                setData(
                                    'partner_pic_occupation',
                                    firstPIC?.pic_occupation ?? '',
                                );
                                setData(
                                    'partner_pic_email',
                                    firstPIC?.email ?? '',
                                );
                                setData(
                                    'partner_pic_phone_number',
                                    firstPIC?.pic_phone_number ?? '',
                                );
                            }}
                        >
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Pilih" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    {partner_list.length > 0 ? (
                                        partner_list.map((partner) => (
                                            <SelectItem
                                                key={partner.app_id}
                                                value={partner.app_id}
                                            >
                                                {partner.name}
                                            </SelectItem>
                                        ))
                                    ) : (
                                        <SelectLabel className="text-gray-400">
                                            Daftar Mitra belum tersedia
                                        </SelectLabel>
                                    )}
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                        <Button
                            variant="outline"
                            onClick={addPartner}
                            type="button"
                        >
                            Daftarkan Mitra
                        </Button>
                    </div>

                    <section className="space-y-2">
                        <p>PIC</p>
                        <div className="flex gap-4">
                            <div className="w-full">
                                <Label htmlFor="pic-name">Mitra PIC</Label>
                                <Input
                                    type="text"
                                    id="pic-name"
                                    value={data.partner_pic_name}
                                    disabled
                                />
                            </div>
                            <div className="w-full">
                                <Label
                                    htmlFor="pic-occupation"
                                    className="w-full"
                                >
                                    Jabatan
                                </Label>
                                <Input
                                    type="text"
                                    id="pic-occupation"
                                    value={data.partner_pic_occupation}
                                    disabled
                                />
                            </div>
                        </div>
                        <div className="w-full">
                            <Label htmlFor="pic-email" className="w-full">
                                Email
                            </Label>
                            <Input
                                type="text"
                                id="pic-email"
                                value={data.partner_pic_email}
                                disabled
                            />
                        </div>
                        <div className="w-full">
                            <Label
                                htmlFor="pic-phone-number"
                                className="w-full"
                            >
                                No HP
                            </Label>
                            <Input
                                type="text"
                                id="pic-phone-number"
                                value={data.partner_pic_phone_number}
                                disabled
                            />
                        </div>
                    </section>

                    <section className="flex-col space-y-4">
                        <div className="flex gap-4">
                            <div className="w-full">
                                <Label htmlFor="cooperation-period-numeric">
                                    Periode Kerja Sama
                                </Label>
                                <Input
                                    type="text"
                                    id="cooperation-period-numeric"
                                    onChange={(e) =>
                                        setData(
                                            'cooperation_period_in_numeric',
                                            e.target.value,
                                        )
                                    }
                                />
                            </div>
                            <div className="w-full pt-6">
                                <Label htmlFor="cooperation-period-text" hidden>
                                    Periode Kerja Sama
                                </Label>
                                <Select
                                    onValueChange={(e) => {
                                        setData(
                                            'cooperation_period_in_text',
                                            e,
                                        );
                                    }}
                                    defaultValue={
                                        data.cooperation_period_in_text
                                    }
                                >
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Pilih" />
                                    </SelectTrigger>
                                    <SelectContent id="cooperation-period-text">
                                        <SelectGroup>
                                            <SelectItem value="Bulan">
                                                Bulan
                                            </SelectItem>
                                            <SelectItem value="Tahun">
                                                Tahun
                                            </SelectItem>
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="w-full">
                                <Label htmlFor="funding-type">
                                    Jenis Pendanaan
                                </Label>
                                <Select
                                    onValueChange={(e) => {
                                        setData('funding_type', e);
                                    }}
                                    defaultValue={data.funding_type}
                                >
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Pilih" />
                                    </SelectTrigger>
                                    <SelectContent id="funding-type">
                                        <SelectGroup>
                                            <SelectItem value="Non Nominal">
                                                Non Nominal
                                            </SelectItem>
                                            <SelectItem value="Nominal">
                                                Nominal
                                            </SelectItem>
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                            </div>
                            {data.funding_type === 'Nominal' && (
                                <div className="w-full">
                                    <Label htmlFor="cooperation-value">
                                        Nilai Kerja Sama
                                    </Label>
                                    <Input
                                        type="text"
                                        id="cooperation-value"
                                        onChange={(e) =>
                                            setData(
                                                'cooperation_value',
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                            )}
                        </div>
                    </section>
                    <section className="space-y-4">
                        <p>Rencana Pelaksanaan Kerja Sama</p>
                        <div>
                            <Label htmlFor="documents">
                                Dokumen Pengajuan Kerja Sama (PDF/DOCX)
                            </Label>
                            <Input
                                type="file"
                                id="documents"
                                onChange={(e) => {
                                    const file = e.target?.files?.[0];
                                    const maximumSize = 5242880; // 5MB
                                    if (file && file.size > maximumSize) {
                                        e.target.value = '';
                                        return;
                                    }
                                    setData('documents', file);
                                }}
                                accept=".pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                            />
                        </div>

                        <div className="flex gap-4">
                            <div className="w-full">
                                <Label htmlFor="draft-contract">
                                    Draft Kontrak (MoU/PKS)
                                </Label>
                                <Input
                                    type="file"
                                    id="draft-contract"
                                    onChange={(e) => {
                                        const file = e.target?.files?.[0];
                                        const maximumSize = 5242880; // 5MB
                                        if (file && file.size > maximumSize) {
                                            e.target.value = '';
                                            return;
                                        }
                                        setData('draft_contract', file);
                                    }}
                                    accept=".pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                                />
                            </div>
                            <div className="w-full">
                                <Label htmlFor="contract-type">
                                    Jenis Kontrak
                                </Label>
                                <Select
                                    onValueChange={(e) => {
                                        setData('contract_type', e);
                                    }}
                                    defaultValue={data.funding_type}
                                >
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Pilih" />
                                    </SelectTrigger>
                                    <SelectContent id="contract-type">
                                        <SelectGroup>
                                            <SelectItem value="MoU">
                                                MoU
                                            </SelectItem>
                                            <SelectItem value="PKS">
                                                PKS
                                            </SelectItem>
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <div className="w-full">
                            <Label htmlFor="attachments">Lampiran</Label>
                            <Input
                                type="file"
                                id="attachments"
                                onChange={(e) => {
                                    const file = e.target?.files?.[0];
                                    const maximumSize = 5242880; // 5MB
                                    if (file && file.size > maximumSize) {
                                        e.target.value = '';
                                        return;
                                    }
                                    setData('attachments', file);
                                }}
                                accept=".pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                            />
                        </div>
                    </section>
                    <Button type="submit" variant="default" className="w-full">
                        Submit
                    </Button>
                </form>
            </DesktopLayout> */}
        </div>
    );
}
