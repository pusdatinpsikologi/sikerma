import type { ProposalSubmission, SharedInterface } from '@/types';
import { router, useForm, usePage } from '@inertiajs/react';
import { ChevronDownIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';
import { Calendar } from './ui/calendar';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from './ui/select';
import { Textarea } from './ui/textarea';

export default function ProposalSubmissionForm() {
    const [open, setOpen] = useState(false);
    const [date, setDate] = useState<Date | undefined>(undefined);
    const { partner_list } = usePage<SharedInterface>().props;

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
        documents: '',
        draft_contract: '',
        contract_type: '',
        attachments: '',
    });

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

    const addPartner = () => {
        router.post(
            '/proposal-submission/add',
            {
                category: 'test',
                name: 'test',
                address: 'test',
                pic_name: 'test',
                pic_occupation: 'test',
                pic_email: 'roossselelee@gmail.com',
                pic_phone_number: '0812345678',
            },
            {
                onSuccess: () => {
                    router.reload({ only: ['partner_list'] });
                },
            },
        );
    };

    return (
        <div>
            <form className="space-y-4">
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
                                    <SelectItem value=" Akademik">
                                        Akademik
                                    </SelectItem>
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </div>
                    <div>
                        <Label htmlFor="cooperation-activity">Aktivitas</Label>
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
                                    {academicActivity.map((activity) => (
                                        <SelectItem
                                            value={activity}
                                            key={activity}
                                        >
                                            {activity}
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
                    <Label htmlFor="cooperation-name">Perihal Kerja Sama</Label>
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
                    <Select onValueChange={(e) => setData('partner_type', e)}>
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
                                <SelectItem value="Swasta">Swasta</SelectItem>
                                <SelectItem value="Individu">
                                    Individu
                                </SelectItem>
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                </div>
                <div>
                    <Label htmlFor="partner-name">Nama Mitra/Organisasi</Label>
                    <Select
                        onValueChange={(e) => {
                            setData('partner_name', e);
                            const firstPIC = partner_list.find(
                                (partner) => partner.app_id === e,
                            );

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
                                firstPIC?.pic_email ?? '',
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
                            <Label htmlFor="pic-occupation" className="w-full">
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
                        <Label htmlFor="pic-phone-number" className="w-full">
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
            </form>
        </div>
    );
}
