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
                <p >Halo {{$executor_name}},</p>
                <div>
                    <p>Kegiatan <b>{{$activity_name}}</b> dengan kode kegiatan <b>{{$activity_code}}</b> memiliki deadline hingga <b>{{$end_date}}</b>.</p>
                    <p>Mohon pastikan seluruh kegiatan proyek dan laporan pendukung telah diselesaikan sebelum tanggal tersebut untuk menghindari keterlambatan. Akses melalui SIKERMA <a href="{{ config('app.url') }}/activity?tab=kegiatan" class="text-blue-500 hover:underline">Klik di sini</a></p>
                </div>

                <p>
                    Salam,<br>
                    <b>Tim SIKERMA – Fakultas Psikologi Universitas Indonesia</b>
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
