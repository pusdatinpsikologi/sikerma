<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="csrf-token" content="{{ csrf_token() }}" />
        <title>{{ config('app.name', 'SiKerma') }}</title>
    </head>


<body style="background-color: #edf1f7; margin: 0; padding: 0;">
    <div style="width: 100%; text-align: center;">
        <div style="padding: 25px;">
            <span style="
                font-size: 20px;
                font-weight: 600;
                color: #2d3748; /* gray-800 */
                font-family: Arial, sans-serif;
            ">
                {{ config('app.name') }}
            </span>
        </div>

        <div style="
            width: 660px;
            max-width: 100%;
            background-color: #ffffff;
            border-radius: 6px;
            padding: 32px;
            margin: 0 auto;
            text-align: left;
            color: #1a1a1a;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            font-family: Arial, sans-serif;
        ">
            <p >Halo {{$approver_name}},</p>
                <div>
                    <p>List kontrak kerja sama yang memasuki tenggat waktu finalisasi kontrak. <a href="{{ config('app.url') }}/cooperative-contract?tab=kontrak" style="color: #3b82f6;text-decoration: underline;">Akses di sini</a></p>
                </div>

                <table style="width: 100%; border-collapse: collapse; border: 1px solid #000;">
                    <thead>
                        <tr>
                            <th style="border: 1px solid #000; padding: 8px; text-align: left;">ID Perjanjian</th>
                            <th style="border: 1px solid #000; padding: 8px; text-align: left;">Judul Perjanjian</th>
                            <th style="border: 1px solid #000; padding: 8px; text-align: left;">Tenggat Waktu</th>
                            <th style="border: 1px solid #000; padding: 8px; text-align: left;">Catatan Terbaru</th>
                        </tr>
                    </thead>

                    <tbody>
                        @foreach ($contracts as $index => $contract)
                            <tr>
                                <td style="padding: 8px; border: 1px solid #000;">
                                    {{ $contract["code"] }}
                                </td>
                                <td style="padding: 8px; border: 1px solid #000;">
                                    {{ $contract["cooperation_name"] }}
                                </td>
                                <td style="padding: 8px; border: 1px solid #000;">
                                    {{ $contract["finalization_deadline"] }}
                                </td>
                                <td style="padding: 8px; border: 1px solid #000;">
                                    {{ $contract["notes"] }}
                                </td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>

                <p>Mohon diselesaikan seluruh proses review, revisi, atau penandatanganan dokumen sebelum batas waktu tersebut.</p>

                <p>
                    Salam,<br>
                    <b>SIKERMA Notifikasi Otomatis</b>
                </p>
        </div>

        <footer>
            <div style="padding: 25px;">
                <span style="
                    font-size: 14px;
                    color: #B0ADC5;
                    font-family: Arial, sans-serif;
                ">
                    &copy; {{ date('Y') }} {{ config('app.name') }}. All rights reserved.
                </span>
            </div>
        </footer>
    </div>
</body>
</html>
