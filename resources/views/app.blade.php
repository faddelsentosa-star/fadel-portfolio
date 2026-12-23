<!DOCTYPE html>
<html lang="id" class="dark">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#05070D">
    <meta name="description" content="Portofolio profesional full-stack Muhammad Fadel Sentosa (FADEL.DEV) — Full-Stack Web Developer, Information Systems Student UNPAM, 3D & Automation Builder.">
    <title inertia>{{ config('app.name', 'FADEL.DEV') }}</title>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">

    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.tsx'])
    @inertiaHead
</head>
<body class="bg-[#05070D] text-slate-200 antialiased selection:bg-cyan-400/30 selection:text-cyan-200">
    @inertia
</body>
</html>
