<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>[FADEL.DEV] Pesan Baru dari {{ $msg->name }}</title>
</head>
<body style="margin:0;padding:24px;background-color:#0b101d;font-family:'Segoe UI',Arial,sans-serif;color:#e2e8f0;">
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:620px;margin:0 auto;background-color:#111827;border:1px solid #1e293b;border-radius:16px;overflow:hidden;">
        <tr>
            <td style="padding:24px 28px;background:linear-gradient(135deg,#0891b2 0%,#6d28d9 100%);color:#ffffff;">
                <p style="margin:0 0 6px;font-size:11px;letter-spacing:2px;text-transform:uppercase;opacity:0.9;">FADEL.DEV • Notifikasi Portofolio</p>
                <h1 style="margin:0;font-size:20px;font-weight:700;line-height:1.3;">Pesan Baru dari {{ $msg->name }}</h1>
            </td>
        </tr>
        <tr>
            <td style="padding:24px 28px;">
                <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;font-size:13px;margin-bottom:20px;">
                    <tr>
                        <td style="padding:8px 0;color:#94a3b8;width:140px;vertical-align:top;border-bottom:1px solid #1e293b;">Nama Pengirim</td>
                        <td style="padding:8px 0;color:#f8fafc;font-weight:600;border-bottom:1px solid #1e293b;">{{ $msg->name }}</td>
                    </tr>
                    <tr>
                        <td style="padding:8px 0;color:#94a3b8;vertical-align:top;border-bottom:1px solid #1e293b;">Email Pengirim</td>
                        <td style="padding:8px 0;border-bottom:1px solid #1e293b;">
                            <a href="mailto:{{ $msg->email }}" style="color:#22d3ee;text-decoration:none;font-weight:600;">{{ $msg->email }}</a>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:8px 0;color:#94a3b8;vertical-align:top;border-bottom:1px solid #1e293b;">Subjek</td>
                        <td style="padding:8px 0;color:#e2e8f0;border-bottom:1px solid #1e293b;">{{ $msg->subject }}</td>
                    </tr>
                    <tr>
                        <td style="padding:8px 0;color:#94a3b8;vertical-align:top;border-bottom:1px solid #1e293b;">Sumber Form</td>
                        <td style="padding:8px 0;color:#a78bfa;font-weight:600;border-bottom:1px solid #1e293b;">{{ $sourceLabel }}</td>
                    </tr>
                    <tr>
                        <td style="padding:8px 0;color:#94a3b8;vertical-align:top;">Waktu Masuk (WIB)</td>
                        <td style="padding:8px 0;color:#cbd5e1;">{{ $receivedAtWib }}</td>
                    </tr>
                </table>

                <div style="background-color:#0b101d;border:1px solid #1e293b;border-left:4px solid #22d3ee;border-radius:10px;padding:16px 18px;">
                    <p style="margin:0 0 8px;font-size:11px;letter-spacing:1.4px;text-transform:uppercase;color:#67e8f9;font-weight:700;">Isi Pesan</p>
                    <p style="margin:0;font-size:14px;line-height:1.65;color:#f1f5f9;">{!! nl2br(e($msg->message)) !!}</p>
                </div>

                <p style="margin:20px 0 0;font-size:12px;color:#94a3b8;line-height:1.5;">
                    Tip: Klik langsung tombol <strong style="color:#e2e8f0;">Balas (Reply)</strong> di Gmail untuk membalas ke <strong style="color:#22d3ee;">{{ $msg->email }}</strong>.
                </p>
            </td>
        </tr>
        <tr>
            <td style="padding:14px 28px;background-color:#090d16;border-top:1px solid #1e293b;font-size:11px;color:#64748b;text-align:center;">
                Email otomatis dari sistem portofolio FADEL.DEV (Laravel 12) • Pesan ID #{{ $msg->id }}
            </td>
        </tr>
    </table>
</body>
</html>
