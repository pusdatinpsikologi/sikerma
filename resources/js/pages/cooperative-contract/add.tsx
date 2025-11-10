import Search from '@/components/search';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import DesktopLayout from '@/layouts/desktop-layout';
import MobileLayout from '@/layouts/mobile-layout';
import type {
    CooperativeContractForm,
    PaymentTerms,
    SharedInterface,
} from '@/types';
import { useForm, usePage } from '@inertiajs/react';
import { format } from 'date-fns';
import { ChevronDownIcon } from 'lucide-react';
import { useState } from 'react';
import CurrencyInput from 'react-currency-input-field';
import { v4 as uuidv4 } from 'uuid';

export default function AddCooperativeContract() {
    const { approved_proposal } = usePage<SharedInterface>().props;
    console.log(approved_proposal);
    const [open, setOpen] = useState(false);
    const [openStartContract, setOpenStartContract] = useState(false);
    const [openEndContract, setOpenEndContract] = useState(false);

    const academicActivity = [
        'Penelitian',
        'Praktek Psikolog',
        'Magang',
        'Dosen Tamu',
        'Aktivitas Lainnya',
    ];

    const nonAcademicActivity = [
        'Penelitian Berbayar',
        'Sponsorship',
        'Assessment',
        'Penyewaan',
        'Renovasi',
        'Aktivitas Lainnya',
    ];

    const { data, setData, errors, post } = useForm<CooperativeContractForm>({
        approved_proposal: {
            app_id: approved_proposal.app_id,
            code: approved_proposal.code,
            initiator_name: approved_proposal.initiator_name,
            cooperation_name: approved_proposal.cooperation_name,
            partner_name: approved_proposal.partner_name,
            cooperation_area: approved_proposal.cooperation_area,
            cooperation_activity: approved_proposal.cooperation_activity,
            finalization_deadline: undefined,
            cooperation_scope: approved_proposal.cooperation_scope,
            cooperation_period_in_numeric:
                approved_proposal.cooperation_period_in_numeric,
            cooperation_period_in_text:
                approved_proposal.cooperation_period_in_text,
            start_contract: undefined,
            end_contract: undefined,
            undersigned_parties_from_university: '',
            university_position: '',
            undersigned_parties_from_partner: '',
            partner_position: '',
            draft_contract: approved_proposal.draft_contract,
            contract_type: approved_proposal.contract_type,
            funding_type: approved_proposal.funding_type,
            cooperation_value: approved_proposal.cooperation_value,
            partners: approved_proposal.partners,
        },
        payment_terms: [
            {
                app_id: uuidv4(),
                amount: '',
                due_date: undefined,
            },
        ],
    });

    const [openStates, setOpenStates] = useState<Record<string, boolean>>(() =>
        data.payment_terms.reduce<Record<string, boolean>>((acc, d) => {
            acc[d.app_id] = false;
            return acc;
        }, {}),
    );

    const setOpenById = (id: string, val: boolean) =>
        setOpenStates((prev) => ({ ...prev, [id]: val }));

    function handlePaymentTermChange<K extends keyof Omit<PaymentTerms, 'id'>>(
        id: string,
        field: K,
        value: PaymentTerms[K],
    ) {
        const updated = data.payment_terms.map((payment) =>
            payment.app_id === id ? { ...payment, [field]: value } : payment,
        );
        setData('payment_terms', updated);
    }

    const addTermPayment = () => {
        const newPaymentTerm: PaymentTerms = {
            app_id: uuidv4(),
            amount: '',
            due_date: undefined,
        };
        setData('payment_terms', [...data.payment_terms, newPaymentTerm]);
        setOpenStates((prev) => ({ ...prev, [newPaymentTerm.app_id]: false }));
    };

    const removeDocument = (id: string) => {
        setData(
            'payment_terms',
            data.payment_terms.filter((d) => d.app_id !== id),
        );
        setOpenStates((prev) => {
            const copy = { ...prev };
            delete copy[id];
            return copy;
        });
    };

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        console.log(data);
        post('/cooperative-contract/add', {
            preserveScroll: true,
            onSuccess: () => {},
        });
    }

    return (
        <div>
            <MobileLayout>
                <div className="absolute inset-x-0 top-20 z-20 flex items-center justify-center lg:hidden">
                    <div className="flex flex-col items-center justify-center gap-10">
                        <div className="flex flex-col items-center justify-center gap-4">
                            <p className="font-quicksand text-2xl font-bold text-blue-ui-dark">
                                Kerja Sama
                            </p>

                            <Search placeholder="Cari Kerja Sama" />
                        </div>
                    </div>
                </div>
            </MobileLayout>

            <DesktopLayout>
                <div className="flex flex-col items-center justify-center">
                    <h1 className="text-3xl font-bold">
                        Add Cooperative Contract
                    </h1>

                    <form className="space-y-8" onSubmit={submit}>
                        <section className="space-y-4">
                            <p className="font-bold">Kontrak</p>
                            <div className="flex gap-4">
                                <div>
                                    <Label htmlFor="cooperation-area">
                                        Area Kerja Sama
                                    </Label>
                                    <Select
                                        onValueChange={(e) => {
                                            setData(
                                                'approved_proposal.cooperation_area',
                                                e,
                                            );
                                        }}
                                        defaultValue={
                                            data.approved_proposal
                                                .cooperation_area
                                        }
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
                                            setData(
                                                'approved_proposal.cooperation_activity',
                                                e,
                                            );
                                        }}
                                        defaultValue={
                                            data.approved_proposal
                                                .cooperation_activity
                                        }
                                    >
                                        <SelectTrigger className="w-[180px]">
                                            <SelectValue placeholder="Pilih" />
                                        </SelectTrigger>
                                        <SelectContent id="cooperation-activity">
                                            <SelectGroup>
                                                {academicActivity.map(
                                                    (activity) => (
                                                        <SelectItem
                                                            value={activity}
                                                            key={activity}
                                                        >
                                                            {activity}
                                                        </SelectItem>
                                                    ),
                                                )}
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <Label
                                        htmlFor="submission-response-deadline"
                                        className="pt-1"
                                    >
                                        Deadline Finalisasi
                                    </Label>
                                    <Popover open={open} onOpenChange={setOpen}>
                                        <PopoverTrigger asChild>
                                            <Button
                                                variant="outline"
                                                id="date"
                                                className="w-48 justify-between font-normal"
                                            >
                                                {data.approved_proposal
                                                    .finalization_deadline
                                                    ? typeof data
                                                          .approved_proposal
                                                          .finalization_deadline ===
                                                      'string'
                                                        ? data.approved_proposal
                                                              .finalization_deadline
                                                        : (
                                                              data
                                                                  .approved_proposal
                                                                  .finalization_deadline as Date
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
                                                    typeof data
                                                        .approved_proposal
                                                        .finalization_deadline ===
                                                    'string'
                                                        ? data.approved_proposal
                                                              .finalization_deadline
                                                            ? new Date(
                                                                  data.approved_proposal.finalization_deadline,
                                                              )
                                                            : undefined
                                                        : data.approved_proposal
                                                              .finalization_deadline
                                                }
                                                onSelect={(date) => {
                                                    setData(
                                                        'approved_proposal.finalization_deadline',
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
                                    Judul Kontrak Kerja Sama
                                </Label>
                                <Input
                                    type="text"
                                    id="cooperation-name"
                                    onChange={(e) =>
                                        setData(
                                            'approved_proposal.cooperation_name',
                                            e.target.value,
                                        )
                                    }
                                    defaultValue={
                                        data.approved_proposal.cooperation_name
                                    }
                                />
                            </div>
                            <div>
                                <Label htmlFor="cooperation-scope">
                                    Ruang Lingkup
                                </Label>
                                <Textarea
                                    id="cooperation-scope"
                                    onChange={(e) =>
                                        setData(
                                            'approved_proposal.cooperation_scope',
                                            e.target.value,
                                        )
                                    }
                                    defaultValue={
                                        data.approved_proposal.cooperation_scope
                                    }
                                />
                            </div>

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
                                                'approved_proposal.cooperation_period_in_numeric',
                                                e.target.value,
                                            )
                                        }
                                        defaultValue={
                                            data.approved_proposal
                                                .cooperation_period_in_numeric
                                        }
                                    />
                                </div>
                                <div className="w-full pt-6">
                                    <Label
                                        htmlFor="cooperation-period-text"
                                        hidden
                                    >
                                        Periode Kerja Sama
                                    </Label>
                                    <Select
                                        onValueChange={(e) => {
                                            setData(
                                                'approved_proposal.cooperation_period_in_text',
                                                e,
                                            );
                                        }}
                                        defaultValue={
                                            data.approved_proposal
                                                .cooperation_period_in_text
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
                                <div className="flex w-full flex-col gap-1">
                                    <Label
                                        htmlFor="start-contract"
                                        className="pt-1"
                                    >
                                        Tanggal Mulai Kontrak
                                    </Label>
                                    <Popover
                                        open={openStartContract}
                                        onOpenChange={setOpenStartContract}
                                    >
                                        <PopoverTrigger asChild>
                                            <Button
                                                variant="outline"
                                                id="start-contract"
                                                className="w-full justify-between font-normal"
                                            >
                                                {data.approved_proposal
                                                    .start_contract
                                                    ? typeof data
                                                          .approved_proposal
                                                          .start_contract ===
                                                      'string'
                                                        ? data.approved_proposal
                                                              .start_contract
                                                        : (
                                                              data
                                                                  .approved_proposal
                                                                  .start_contract as Date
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
                                                    typeof data
                                                        .approved_proposal
                                                        .start_contract ===
                                                    'string'
                                                        ? data.approved_proposal
                                                              .start_contract
                                                            ? new Date(
                                                                  data.approved_proposal.start_contract,
                                                              )
                                                            : undefined
                                                        : data.approved_proposal
                                                              .start_contract
                                                }
                                                onSelect={(date) => {
                                                    setData(
                                                        'approved_proposal.start_contract',
                                                        date,
                                                    );
                                                    setOpenStartContract(false);
                                                }}
                                                captionLayout="dropdown"
                                            />
                                        </PopoverContent>
                                    </Popover>
                                </div>
                                <div className="flex w-full flex-col gap-1">
                                    <Label
                                        htmlFor="end-contract"
                                        className="pt-1"
                                    >
                                        Tanggal Selesai Kontrak
                                    </Label>
                                    <Popover
                                        open={openEndContract}
                                        onOpenChange={setOpenEndContract}
                                    >
                                        <PopoverTrigger asChild>
                                            <Button
                                                variant="outline"
                                                id="end-contract"
                                                className="w-full justify-between font-normal"
                                            >
                                                {data.approved_proposal
                                                    .end_contract
                                                    ? typeof data
                                                          .approved_proposal
                                                          .end_contract ===
                                                      'string'
                                                        ? data.approved_proposal
                                                              .end_contract
                                                        : (
                                                              data
                                                                  .approved_proposal
                                                                  .end_contract as Date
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
                                                    typeof data
                                                        .approved_proposal
                                                        .end_contract ===
                                                    'string'
                                                        ? data.approved_proposal
                                                              .end_contract
                                                            ? new Date(
                                                                  data.approved_proposal.end_contract,
                                                              )
                                                            : undefined
                                                        : data.approved_proposal
                                                              .end_contract
                                                }
                                                onSelect={(date) => {
                                                    setData(
                                                        'approved_proposal.end_contract',
                                                        date,
                                                    );
                                                    setOpenEndContract(false);
                                                }}
                                                captionLayout="dropdown"
                                            />
                                        </PopoverContent>
                                    </Popover>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-full">
                                    <Label htmlFor="undersigned-parties-from-university">
                                        Pihak yang bertandatangan - Civitas UI
                                    </Label>
                                    <Input
                                        type="text"
                                        id="undersigned-parties-from-university"
                                        onChange={(e) =>
                                            setData(
                                                'approved_proposal.undersigned_parties_from_university',
                                                e.target.value,
                                            )
                                        }
                                        defaultValue={
                                            data.approved_proposal
                                                .undersigned_parties_from_university
                                        }
                                    />
                                </div>
                                <div className="w-full pt-6">
                                    <Label htmlFor="university-position" hidden>
                                        Pihak yang bertandatangan - Civitas UI
                                    </Label>
                                    <Input
                                        type="text"
                                        id="university-position"
                                        onChange={(e) =>
                                            setData(
                                                'approved_proposal.university_position',
                                                e.target.value,
                                            )
                                        }
                                        defaultValue={
                                            data.approved_proposal
                                                .university_position
                                        }
                                    />
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-full">
                                    <Label htmlFor="undersigned-parties-from-partner">
                                        Pihak yang bertandatangan - Mitra
                                    </Label>
                                    <Input
                                        type="text"
                                        id="undersigned-parties-from-partner"
                                        onChange={(e) =>
                                            setData(
                                                'approved_proposal.undersigned_parties_from_partner',
                                                e.target.value,
                                            )
                                        }
                                        defaultValue={
                                            data.approved_proposal
                                                .partner_position
                                        }
                                    />
                                </div>
                                <div className="w-full pt-6">
                                    <Label htmlFor="partner-position" hidden>
                                        Pihak yang bertandatangan - Mitra
                                    </Label>
                                    <Input
                                        type="text"
                                        id="partner-position"
                                        onChange={(e) =>
                                            setData(
                                                'approved_proposal.partner_position',
                                                e.target.value,
                                            )
                                        }
                                        defaultValue={
                                            data.approved_proposal
                                                .partner_position
                                        }
                                    />
                                </div>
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
                                            if (
                                                file &&
                                                file.size > maximumSize
                                            ) {
                                                e.target.value = '';
                                                return;
                                            }
                                            setData(
                                                'approved_proposal.draft_contract',
                                                file,
                                            );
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
                                            setData(
                                                'approved_proposal.contract_type',
                                                e,
                                            );
                                        }}
                                        defaultValue={
                                            data.approved_proposal.contract_type
                                        }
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
                            <div className="flex gap-4">
                                <div className="w-full">
                                    <Label htmlFor="funding-type">
                                        Jenis Pendanaan
                                    </Label>
                                    <Select
                                        onValueChange={(e) => {
                                            setData(
                                                'approved_proposal.funding_type',
                                                e,
                                            );
                                        }}
                                        defaultValue={
                                            data.approved_proposal.funding_type
                                        }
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
                                {data.approved_proposal.funding_type ===
                                    'Nominal' && (
                                    <div className="w-full">
                                        <Label htmlFor="cooperation-value">
                                            Nilai Kerja Sama
                                        </Label>
                                        <CurrencyInput
                                            id="cooperation-value"
                                            prefix="Rp"
                                            decimalsLimit={2}
                                            className="flex h-9 w-full min-w-0 rounded-md rounded-r-none border border-r-0 border-input bg-white px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-sm dark:aria-invalid:ring-destructive/40"
                                            intlConfig={{
                                                locale: 'id-ID',
                                                currency: 'IDR',
                                            }}
                                            onValueChange={(e) =>
                                                setData(
                                                    'approved_proposal.cooperation_value',
                                                    e as string,
                                                )
                                            }
                                            defaultValue={
                                                approved_proposal.cooperation_value
                                            }
                                        />
                                    </div>
                                )}
                            </div>
                        </section>

                        <section className="space-y-4">
                            <p className="font-bold">Termin Pembayaran</p>
                            {data.payment_terms.map((paymentTerm, index) => (
                                <div key={paymentTerm.app_id}>
                                    <p>Pembayaran {index + 1}</p>
                                    <div className="flex gap-4">
                                        <div>
                                            <Label htmlFor="amount">
                                                Jumlah
                                            </Label>
                                            <CurrencyInput
                                                id="amount"
                                                prefix="Rp"
                                                decimalsLimit={2}
                                                className="flex h-9 w-full min-w-0 rounded-md rounded-r-none border border-r-0 border-input bg-white px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-sm dark:aria-invalid:ring-destructive/40"
                                                intlConfig={{
                                                    locale: 'id-ID',
                                                    currency: 'IDR',
                                                }}
                                                onValueChange={(e) => {
                                                    handlePaymentTermChange(
                                                        paymentTerm.app_id,
                                                        'amount',
                                                        e as string,
                                                    );
                                                }} // val is unformatted string number
                                            />
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <Label
                                                htmlFor="due-date"
                                                className="pt-1"
                                            >
                                                Tanggal
                                            </Label>
                                            <Popover
                                                open={
                                                    !!openStates[
                                                        paymentTerm.app_id
                                                    ]
                                                }
                                                onOpenChange={(isOpen) =>
                                                    setOpenById(
                                                        paymentTerm.app_id,
                                                        isOpen,
                                                    )
                                                }
                                            >
                                                <PopoverTrigger asChild>
                                                    <Button
                                                        variant="outline"
                                                        id="date"
                                                        className="w-48 justify-between font-normal"
                                                    >
                                                        {paymentTerm.due_date
                                                            ? format(
                                                                  paymentTerm.due_date,
                                                                  'dd/MM/yyyy',
                                                              )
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
                                                            paymentTerm.due_date ??
                                                            undefined
                                                        }
                                                        onSelect={(value) => {
                                                            handlePaymentTermChange(
                                                                paymentTerm.app_id,
                                                                'due_date',
                                                                value ??
                                                                    undefined,
                                                            );
                                                            setOpenById(
                                                                paymentTerm.app_id,
                                                                false,
                                                            );
                                                        }}
                                                        captionLayout="dropdown"
                                                    />
                                                </PopoverContent>
                                            </Popover>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                removeDocument(
                                                    paymentTerm.app_id,
                                                )
                                            }
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            ))}

                            <Button type="button" onClick={addTermPayment}>
                                Tambah Termin
                            </Button>
                        </section>

                        <Button type="submit">Submit</Button>
                    </form>
                </div>
            </DesktopLayout>
        </div>
    );
}
