<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="csrf-token" content="{{ csrf_token() }}" />
        <title>{{ config('app.name', 'SiKerma') }}</title>
    </head>

    <body style="background-color:#edf1f7; margin:0; padding:0;">
        <div style="width:100%; text-align:center;">
            <div style="padding:25px;">
                <span style="
                    font-size:20px;
                    font-weight:600;
                    color:#2d3748; /* gray-800 */
                    font-family:Arial, sans-serif;
                ">
                    {{ config('app.name') }}
                </span>
            </div>

            <div style="
                width:660px;
                max-width:100%;
                margin:0 auto;
                background-color:#ffffff;
                border-radius:6px;
                padding:32px;
                text-align:left;
                color:#1a1a1a;
                font-family:Arial, sans-serif;
                box-shadow:0 2px 8px rgba(0,0,0,0.1);
            ">
                <p >Halo {{ $initiator_name }},</p>
                <div>
                    <p>Usulan kerja sama untuk pengajuan dengan kode <b>{{$code}}</b> telah dibatalkan otomatis karena melebihi tenggat waktu proses yang telah Anda ditentukan.</p>
                    <p style="padding-top:8px; margin:0; padding-bottom:8px;">Usulan Anda:</p>
                </div>

                <!-- Middle list with top+bottom border -->
                <div style="
                    border-top:1px solid #000;
                    border-bottom:1px solid #000;
                    padding-top:16px;
                    padding-bottom:16px;
                ">
                    <ul style="
                        list-style-type:disc;
                        padding-left:32px;
                        margin:0;
                    ">
                        <li style="margin-bottom:8px;"><b>Perihal Kerja Sama:</b> {{ $cooperation_name }}</li>
                        <li style="margin-bottom:8px;"><b>Area Kerja Sama:</b> {{ $cooperation_area }}</li>
                        <li style="margin-bottom:8px;"><b>Aktivitas:</b> {{ $cooperation_activity }}</li>
                        <li style="margin-bottom:8px;"><b>Tenggat Usulan:</b> {{ $submission_response_deadline }}</li>
                    </ul>
                </div>

                <p>Anda dapat membuat pengajuan baru apabila kerja sama masih akan dilanjutkan. <a href="{{ config('app.url') }}/cooperative-contract?tab=proposal" class="text-blue-500 hover:underline">Klik Disini</a></p>

                <p>
                    Salam,<br>
                    <b>SIKERMA Notifikasi Otomatis</b>
                </p>
            </div>
            <footer>
                <div style="padding:25px;">
                    <span style="
                        font-size:14px;
                        color:#B0ADC5;
                        font-family:Arial, sans-serif;
                    ">
                        &copy; {{ date('Y') }} {{ config('app.name') }}. All rights reserved.
                    </span>
                </div>
            </footer>

        </div>
    </body>
</html>
