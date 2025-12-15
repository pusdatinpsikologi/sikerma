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
            <div
                style="
                    width: 660px;
                    max-width: 100%;
                    background-color: #ffffff;
                    border-radius: 6px;
                    padding: 32px;
                    margin: 0 auto;
                    text-align: left;
                    color: #1a1a1a;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                    font-family: Arial, sans-serif;"
            >
                <p >Halo {{$executor_name}},</p>
                <div>
                    <p>Kegiatan <b>{{$activity_name}}</b> dengan kode kegiatan <b>{{$activity_code}}</b> memiliki deadline hingga <b>{{$end_date}}</b>.</p>
                    <p>Mohon pastikan seluruh kegiatan proyek dan laporan pendukung telah diselesaikan sebelum tanggal tersebut untuk menghindari keterlambatan. Akses melalui SIKERMA <a href="{{ config('app.url') }}/activity?tab=kegiatan" style="color: #3b82f6;text-decoration: underline;">Klik di sini</a></p>
                </div>

                <p>
                    Salam,<br>
                    <b>Tim SIKERMA – Fakultas Psikologi Universitas Indonesia</b>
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
