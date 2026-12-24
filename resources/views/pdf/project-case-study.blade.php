<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Studi Kasus — {{ $project->title }}</title>
    <style>
        @page {
            margin: 22mm 16mm 20mm 16mm;
        }
        * {
            box-sizing: border-box;
        }
        body {
            font-family: DejaVu Sans, sans-serif;
            font-size: 9.5pt;
            line-height: 1.5;
            color: #1f2937;
            margin: 0;
            padding: 0;
        }
        .doc-header {
            border-bottom: 2px solid #0f172a;
            padding-bottom: 12px;
            margin-bottom: 16px;
        }
        .header-table {
            width: 100%;
            border-collapse: collapse;
        }
        .kicker {
            font-size: 7.5pt;
            letter-spacing: 1.4px;
            text-transform: uppercase;
            color: #0e7490;
            font-weight: bold;
            margin: 0 0 4px 0;
        }
        .doc-title {
            font-size: 16.5pt;
            font-weight: bold;
            color: #0f172a;
            margin: 0 0 4px 0;
            line-height: 1.22;
        }
        .doc-subtitle {
            font-size: 8.5pt;
            color: #475569;
            margin: 0;
        }
        .avatar-box {
            width: 56px;
            height: 56px;
            border-radius: 10px;
            overflow: hidden;
            border: 1px solid #cbd5e1;
            text-align: center;
            vertical-align: middle;
            background-color: #0f172a;
            color: #22d3ee;
            font-size: 16pt;
            font-weight: bold;
            line-height: 56px;
            margin-left: auto;
        }
        .avatar-img {
            width: 56px;
            height: 56px;
            border-radius: 10px;
            border: 1px solid #cbd5e1;
            object-fit: cover;
        }
        .meta-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 16px;
            font-size: 8.6pt;
            background-color: #f8fafc;
            border: 1px solid #e2e8f0;
        }
        .meta-table td {
            padding: 6px 10px;
            border-bottom: 1px solid #e2e8f0;
            vertical-align: top;
        }
        .meta-label {
            width: 24%;
            font-weight: bold;
            color: #334155;
            background-color: #f1f5f9;
        }
        .meta-val {
            width: 76%;
            color: #0f172a;
        }
        .section {
            margin-bottom: 13px;
            page-break-inside: avoid;
        }
        .section-title {
            font-size: 10.5pt;
            font-weight: bold;
            color: #0f172a;
            border-left: 3.5px solid #0891b2;
            padding-left: 8px;
            margin: 0 0 6px 0;
            text-transform: uppercase;
            letter-spacing: 0.4px;
        }
        .section-body {
            margin: 0;
            color: #334155;
            text-align: left;
            white-space: pre-line;
        }
        .chip {
            display: inline-block;
            padding: 2px 7px;
            margin: 1px 3px 2px 0;
            font-size: 7.8pt;
            background-color: #ecfeff;
            color: #155e75;
            border: 1px solid #a5f3fc;
            border-radius: 4px;
        }
        .compare-table {
            width: 100%;
            border-collapse: separate;
            border-spacing: 8px 0;
            margin: 0 -8px;
        }
        .compare-col {
            width: 50%;
            vertical-align: top;
            border: 1px solid #e2e8f0;
            border-radius: 6px;
            padding: 9px 11px;
        }
        .col-pros {
            background-color: #f0fdf4;
            border-color: #bbf7d0;
        }
        .col-cons {
            background-color: #fffbeb;
            border-color: #fde68a;
        }
        .col-heading {
            font-size: 8.8pt;
            font-weight: bold;
            margin: 0 0 5px 0;
            text-transform: uppercase;
            letter-spacing: 0.3px;
        }
        .heading-pros { color: #166534; }
        .heading-cons { color: #92400e; }
        ul.clean-list {
            margin: 0;
            padding-left: 14px;
        }
        ul.clean-list li {
            margin-bottom: 3.5px;
            font-size: 8.6pt;
            color: #1e293b;
        }
        .impact-box {
            background-color: #f8fafc;
            border: 1px solid #cbd5e1;
            border-radius: 6px;
            padding: 9px 12px;
        }
        .footer {
            position: fixed;
            bottom: -14mm;
            left: 0;
            right: 0;
            border-top: 1px solid #cbd5e1;
            padding-top: 5px;
            font-size: 7.5pt;
            color: #64748b;
        }
        .footer-table {
            width: 100%;
            border-collapse: collapse;
        }
        .page-num:before {
            content: "Halaman " counter(page);
        }
    </style>
</head>
<body>
    <div class="footer">
        <table class="footer-table">
            <tr>
                <td>{{ $owner['name'] ?? 'Muhammad Fadel Sentosa' }} — Portofolio FADEL.DEV • Dicetak {{ $generatedAt }}</td>
                <td style="text-align:right;"><span class="page-num"></span></td>
            </tr>
        </table>
    </div>

    <div class="doc-header">
        <table class="header-table">
            <tr>
                <td style="vertical-align:middle;padding-right:12px;">
                    <p class="kicker">FADEL.DEV &mdash; Technical Project Case Study</p>
                    <h1 class="doc-title">{{ $project->title }}</h1>
                    <p class="doc-subtitle">Disusun oleh {{ $owner['name'] ?? 'Muhammad Fadel Sentosa' }} &bull; {{ $owner['major'] ?? 'S1 Sistem Informasi' }}, {{ $owner['university'] ?? 'UNPAM' }} &bull; {{ $owner['email'] ?? 'faddelsentosa@gmail.com' }}</p>
                </td>
                <td style="width:64px;vertical-align:middle;text-align:right;">
                    @if(!empty($avatarDataUri))
                        <img src="{{ $avatarDataUri }}" alt="Foto Profil" class="avatar-img">
                    @else
                        <div class="avatar-box">MF</div>
                    @endif
                </td>
            </tr>
        </table>
    </div>

    <table class="meta-table">
        <tr>
            <td class="meta-label">Kategori</td>
            <td class="meta-val">{{ $project->category }}</td>
        </tr>
        <tr>
            <td class="meta-label">Tanggal &amp; Tahun</td>
            <td class="meta-val">{{ $project->project_date ?: $project->year }} @if($project->project_year) ({{ $project->project_year }}) @endif</td>
        </tr>
        <tr>
            <td class="meta-label">Durasi Pengerjaan</td>
            <td class="meta-val">{{ $project->duration ?: '—' }}</td>
        </tr>
        <tr>
            <td class="meta-label">Peran</td>
            <td class="meta-val">{{ $project->role ?: 'Full-Stack Developer' }}</td>
        </tr>
        <tr>
            <td class="meta-label">Tech Stack</td>
            <td class="meta-val">
                @foreach($project->tech_stack ?? [] as $tech)
                    <span class="chip">{{ $tech }}</span>
                @endforeach
            </td>
        </tr>
        <tr>
            <td class="meta-label">Tautan Repo / Demo</td>
            <td class="meta-val">
                Repo: {{ $project->repo_url ?: 'https://github.com/faddelsentosa-star' }}
                @if($project->demo_url)
                    <br>Demo: {{ $project->demo_url }}
                @endif
            </td>
        </tr>
    </table>

    <div class="section">
        <h2 class="section-title">1. Ringkasan Eksekutif</h2>
        <p class="section-body">{{ $project->summary }}</p>
        @if($project->description && $project->description !== $project->summary)
            <p class="section-body" style="margin-top:5px;">{{ $project->description }}</p>
        @endif
    </div>

    @if($project->problem_statement)
    <div class="section">
        <h2 class="section-title">2. Masalah (Problem Statement)</h2>
        <p class="section-body">{{ $project->problem_statement }}</p>
    </div>
    @endif

    @if($project->analysis)
    <div class="section">
        <h2 class="section-title">3. Analisis Sistem &amp; Kebutuhan</h2>
        <p class="section-body">{{ $project->analysis }}</p>
    </div>
    @endif

    @if($project->development_process)
    <div class="section">
        <h2 class="section-title">4. Proses Pembuatan &amp; Arsitektur</h2>
        <p class="section-body">{{ $project->development_process }}</p>
    </div>
    @endif

    @if($project->solution)
    <div class="section">
        <h2 class="section-title">5. Solusi &amp; Implementasi</h2>
        <p class="section-body">{{ $project->solution }}</p>
    </div>
    @endif

    @if(!empty($project->pros) || !empty($project->cons))
    <div class="section">
        <h2 class="section-title">6. Evaluasi Objektif: Kelebihan vs Kekurangan</h2>
        <table class="compare-table">
            <tr>
                <td class="compare-col col-pros">
                    <p class="col-heading heading-pros">Kelebihan / Keunggulan</p>
                    <ul class="clean-list">
                        @forelse($project->pros ?? [] as $pro)
                            <li>{{ $pro }}</li>
                        @empty
                            <li>Belum dicatat.</li>
                        @endforelse
                    </ul>
                </td>
                <td class="compare-col col-cons">
                    <p class="col-heading heading-cons">Kekurangan / Rencana Pengembangan</p>
                    <ul class="clean-list">
                        @forelse($project->cons ?? [] as $con)
                            <li>{{ $con }}</li>
                        @empty
                            <li>Belum dicatat.</li>
                        @endforelse
                    </ul>
                </td>
            </tr>
        </table>
    </div>
    @endif

    @if(!empty($project->impact) || !empty($project->highlights))
    <div class="section">
        <h2 class="section-title">7. Hasil &amp; Dampak</h2>
        <div class="impact-box">
            <ul class="clean-list">
                @foreach(($project->impact ?: $project->highlights) ?? [] as $item)
                    <li>{{ $item }}</li>
                @endforeach
            </ul>
        </div>
    </div>
    @endif
</body>
</html>
