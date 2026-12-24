<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>[FADEL.DEV] Kode Verifikasi Login Admin</title>
</head>
<body style="margin:0;padding:24px;background-color:#05070D;font-family:'Segoe UI',Arial,sans-serif;color:#E2E8F0;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;margin:0 auto;background-color:#0B101D;border:1px solid #1E293B;border-radius:16px;overflow:hidden;">
        <tr>
            <td style="padding:24px 28px;border-bottom:1px solid #1E293B;background:linear-gradient(135deg,#082032,#131A2D);">
                <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#22D3EE;font-weight:700;">
                    FADEL.DEV &bull; KEAMANAN ADMIN
                </div>
                <h1 style="margin:8px 0 0;font-size:20px;color:#FFFFFF;">
                    Kode Verifikasi Login (OTP)
                </h1>
            </td>
        </tr>
        <tr>
            <td style="padding:28px;">
                <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#CBD5E1;">
                    Halo <strong style="color:#FFFFFF;">{{ $recipientName }}</strong>,
                </p>
                <p style="margin:0 0 20px;font-size:14px;line-height:1.6;color:#CBD5E1;">
                    Seseorang sedang mencoba masuk ke Admin Mini-Dashboard <strong style="color:#FFFFFF;">FADEL.DEV</strong>. Masukkan 6 digit kode berikut untuk melanjutkan proses autentikasi:
                </p>

                <div style="margin:24px 0;padding:20px;border-radius:12px;background-color:#05070D;border:1px solid #22D3EE;text-align:center;">
                    <span style="display:inline-block;font-family:'Courier New',monospace;font-size:32px;font-weight:700;letter-spacing:10px;color:#22D3EE;">
                        {{ $otpCode }}
                    </span>
                </div>

                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size:12px;color:#94A3B8;background-color:#0F172A;border-radius:10px;padding:12px 16px;">
                    <tr>
                        <td style="padding:4px 0;">Berlaku selama</td>
                        <td style="padding:4px 0;text-align:right;color:#F8FAFC;font-weight:600;">{{ $expiresMinutes }} menit</td>
                    </tr>
                    <tr>
                        <td style="padding:4px 0;">Waktu permintaan</td>
                        <td style="padding:4px 0;text-align:right;color:#F8FAFC;">{{ $requestedAtWib }}</td>
                    </tr>
                    <tr>
                        <td style="padding:4px 0;">Alamat IP</td>
                        <td style="padding:4px 0;text-align:right;color:#F8FAFC;font-family:'Courier New',monospace;">{{ $ipAddress ?: '-' }}</td>
                    </tr>
                </table>

                <p style="margin:20px 0 0;font-size:12px;line-height:1.6;color:#94A3B8;">
                    Jangan bagikan kode ini kepada siapa pun. Jika Anda tidak melakukan percobaan login ini, segera ubah password dan Security PIN Anda melalui dashboard admin.
                </p>
            </td>
        </tr>
        <tr>
            <td style="padding:16px 28px;border-top:1px solid #1E293B;font-size:11px;color:#64748B;text-align:center;">
                Email keamanan otomatis dari sistem autentikasi FADEL.DEV.
            </td>
        </tr>
    </table>
</body>
</html>
