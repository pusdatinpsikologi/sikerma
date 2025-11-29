<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="csrf-token" content="{{ csrf_token() }}" />

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Quicksand:wght@300..700&display=swap" rel="stylesheet" />

        <title>{{ config('app.name', 'SiKerma') }}</title>

        @vite(['resources/css/app.css', 'resources/js/app.tsx'])
    </head>

    <body class="bg-[#edf1f7]">
        <div class="flex flex-col items-center justify-center">
            <div class="p-[25px]">
                <span class="text-xl font-semibold text-gray-800">
                    {{ config('app.name') }}
                </span>
            </div>
            <div
                class="flex w-[660px] max-w-full flex-col gap-4 rounded-md bg-white p-8 text-left text-black-ui shadow-md"
            >
                <p >Halo {{$initiator_name}},</p>
                <div>
                    <p>Usulan kerja sama untuk pengajuan dengan kode <b>{{$code}}</b> telah diperiksa dan memerlukan revisi.</p>
                    <p class='pt-2'>Usulan Anda:</p>
                </div>

                <div class="border-t border-b py-4 border-black">
                    <ul class="list-disc list-inside px-8 space-y-3">
                        <li><b>Perihal Kerja Sama:</b> {{$cooperation_name}}</li>
                        <li><b>Area Kerja Sama:</b> {{$cooperation_area}}</li>
                        <li><b>Aktivitas:</b> {{$cooperation_activity}} </li>
                        <li><b>Tenggat Usulan:</b> {{$submission_response_deadline}} </li>
                    </ul>
                </div>

                <div class="border-b border-black pb-4">
                    <p>Catatan Revisi:</p>
                </div>

                <div class="border-b border-black pb-4">
                    <b>{{$latest_notes}}</b>
                </div>

                <p>
                    Segera lakukan perbaikan pada form pengajuan di SIKERMA dan lakukan submit form sebelum tenggat waktu usulan berakhir.
                    <a href="{{ config('app.url') }}/proposal-submission/{{$proposal_id}}" class="text-blue-500 hover:underline">Klik Disini</a>
                </p>

                <p>
                    Salam,<br>
                    <b>SIKERMA Notifikasi Otomatis</b>
                </p>
            </div>

            <footer>
                <div class="p-[25px]">
                    <span class="text-sm text-[#B0ADC5]">
                        &copy;
                        {{ date('Y') }}
                        {{ config('app.name') }}. All rights reserved.
                    </span>
                </div>
            </footer>
        </div>
    </body>
</html>
