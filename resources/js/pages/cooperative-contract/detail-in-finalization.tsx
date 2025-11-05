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
import type { FinalizedContract, PaymentTerms, SharedInterface } from '@/types';
import { useForm, usePage } from '@inertiajs/react';
import { format } from 'date-fns';
import { ChevronDownIcon } from 'lucide-react';
import { useState } from 'react';
import CurrencyInput from 'react-currency-input-field';
import { v4 as uuidv4 } from 'uuid';

export default function CooperativeContractDetailInFinalization() {
    const { cooperative_contract_final } = usePage<SharedInterface>().props;
    const [openStartContract, setOpenStartContract] = useState(false);
    const [openEndContract, setOpenEndContract] = useState(false);
    console.log(cooperative_contract_final);

    const startDateWithTimezone = new Date(
        `${cooperative_contract_final.start_contract}Z`,
    );
    const endDateWithTimezone = new Date(
        `${cooperative_contract_final.end_contract}Z`,
    );

    const mappedPaymentTerms = cooperative_contract_final.payment_terms.map(
        (paymentTerm) => {
            return {
                ...paymentTerm,
                due_date: new Date(`${paymentTerm.due_date}Z`),
            };
        },
    );

    const { data, setData, errors, post } = useForm<FinalizedContract>({
        app_id: cooperative_contract_final.app_id,
        code: cooperative_contract_final.code,
        initiator_name: cooperative_contract_final.initiator_name,
        cooperation_name: cooperative_contract_final.cooperation_name,
        partner_name: cooperative_contract_final.partner_name,
        final_document_version:
            cooperative_contract_final.final_document_version,
        reference_number: cooperative_contract_final.reference_number,
        cooperation_period_in_numeric:
            cooperative_contract_final.cooperation_period_in_numeric,
        cooperation_period_in_text:
            cooperative_contract_final.cooperation_period_in_text,
        start_contract: startDateWithTimezone,
        end_contract: endDateWithTimezone,
        undersigned_parties_from_university:
            cooperative_contract_final.undersigned_parties_from_university,
        university_position: cooperative_contract_final.university_position,
        undersigned_parties_from_partner:
            cooperative_contract_final.undersigned_parties_from_partner,
        partner_position: cooperative_contract_final.partner_position,
        partners: cooperative_contract_final.partners,
        fund_type: cooperative_contract_final.fund_type,
        cooperation_value: cooperative_contract_final.cooperation_value,
        payment_terms: mappedPaymentTerms,
        latest_status: cooperative_contract_final.latest_status,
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
        post('/cooperative-contract/{id}/finalize', {
            preserveScroll: true,
            onSuccess: () => {},
        });
    }

    return (
        <div className="flex flex-col items-center justify-center">
            <h1 className="text-3xl font-bold">
                Cooperative Contract Detail in Finalization
            </h1>

            <form className="w-1/3 space-y-8" onSubmit={submit}>
                <section className="space-y-4">
                    <div>
                        <Label htmlFor="cooperation-name">
                            Judul Kontrak Kerja Sama
                        </Label>
                        <Input
                            type="text"
                            id="cooperation-name"
                            onChange={(e) =>
                                setData('cooperation_name', e.target.value)
                            }
                            defaultValue={data.cooperation_name}
                        />
                    </div>

                    <div>
                        <Label htmlFor="reference-number">Nomor MoU/PKS</Label>
                        <Input
                            type="text"
                            id="reference-number"
                            onChange={(e) =>
                                setData('reference_number', e.target.value)
                            }
                            defaultValue={data.reference_number}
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
                                        'cooperation_period_in_numeric',
                                        e.target.value,
                                    )
                                }
                                defaultValue={
                                    data.cooperation_period_in_numeric
                                }
                            />
                        </div>
                        <div className="w-full pt-6">
                            <Label htmlFor="cooperation-period-text" hidden>
                                Periode Kerja Sama
                            </Label>
                            <Select
                                onValueChange={(e) => {
                                    setData('cooperation_period_in_text', e);
                                }}
                                defaultValue={data.cooperation_period_in_text}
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
                            <Label htmlFor="start-contract" className="pt-1">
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
                                        {data.start_contract
                                            ? typeof data.start_contract ===
                                              'string'
                                                ? data.start_contract
                                                : (
                                                      data.start_contract as Date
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
                                            typeof data.start_contract ===
                                            'string'
                                                ? data.start_contract
                                                    ? new Date(
                                                          data.start_contract,
                                                      )
                                                    : undefined
                                                : data.start_contract
                                        }
                                        onSelect={(date) => {
                                            setData('start_contract', date);
                                            setOpenStartContract(false);
                                        }}
                                        captionLayout="dropdown"
                                    />
                                </PopoverContent>
                            </Popover>
                        </div>
                        <div className="flex w-full flex-col gap-1">
                            <Label htmlFor="end-contract" className="pt-1">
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
                                        {data.end_contract
                                            ? typeof data.end_contract ===
                                              'string'
                                                ? data.end_contract
                                                : (
                                                      data.end_contract as Date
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
                                            typeof data.end_contract ===
                                            'string'
                                                ? data.end_contract
                                                    ? new Date(
                                                          data.end_contract,
                                                      )
                                                    : undefined
                                                : data.end_contract
                                        }
                                        onSelect={(date) => {
                                            setData('end_contract', date);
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
                                        'undersigned_parties_from_university',
                                        e.target.value,
                                    )
                                }
                                defaultValue={
                                    data.undersigned_parties_from_university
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
                                        'university_position',
                                        e.target.value,
                                    )
                                }
                                defaultValue={data.university_position}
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
                                        'undersigned_parties_from_partner',
                                        e.target.value,
                                    )
                                }
                                defaultValue={data.partner_position}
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
                                    setData('partner_position', e.target.value)
                                }
                                defaultValue={data.partner_position}
                            />
                        </div>
                    </div>
                    <div>
                        <Label htmlFor="implementator">Pelaksana</Label>
                        <Input
                            type="text"
                            id="implementator"
                            onChange={(e) =>
                                setData('partner_name', e.target.value)
                            }
                            defaultValue={data.partner_name}
                        />
                    </div>
                    <div>
                        <Label htmlFor="implementator-pic">PIC Pelaksana</Label>
                        <Input
                            type="text"
                            id="implementator-pic"
                            // onChange={(e) =>
                            //     setData('partners', e.target.value)
                            // }
                            defaultValue={data.partner_name}
                        />
                    </div>
                </section>

                <section className="space-y-4">
                    <p className="font-bold">Termin Pembayaran</p>
                    <div className="flex gap-4">
                        <div className="w-full">
                            <Label htmlFor="funding-type">
                                Jenis Pendanaan
                            </Label>
                            <Select
                                onValueChange={(e) => {
                                    setData('fund_type', e);
                                }}
                                defaultValue={data.fund_type}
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
                        {data.fund_type === 'Nominal' && (
                            <div className="w-full">
                                <Label htmlFor="cooperation-value">
                                    Nilai Kerja Sama
                                </Label>
                                <CurrencyInput
                                    id="amount"
                                    prefix="Rp"
                                    decimalsLimit={2}
                                    defaultValue={data.cooperation_value}
                                    className="flex h-9 w-full min-w-0 rounded-md rounded-r-none border border-r-0 border-input bg-white px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-sm dark:aria-invalid:ring-destructive/40"
                                    intlConfig={{
                                        locale: 'id-ID',
                                        currency: 'IDR',
                                    }}
                                    onValueChange={(e) => {
                                        setData(
                                            'cooperation_value',
                                            e as string,
                                        );
                                    }}
                                />
                            </div>
                        )}
                    </div>

                    {data.payment_terms.map((paymentTerm, index) => (
                        <div key={paymentTerm.app_id}>
                            <p>Pembayaran {index + 1}</p>
                            <div className="flex gap-4">
                                <div>
                                    <Label htmlFor="amount">Jumlah</Label>
                                    <CurrencyInput
                                        id="amount"
                                        prefix="Rp"
                                        decimalsLimit={2}
                                        defaultValue={paymentTerm.amount}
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
                                    <Label htmlFor="due-date" className="pt-1">
                                        Tanggal
                                    </Label>
                                    <Popover
                                        open={!!openStates[paymentTerm.app_id]}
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
                                                        value ?? undefined,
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
                                        removeDocument(paymentTerm.app_id)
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
    );
}
