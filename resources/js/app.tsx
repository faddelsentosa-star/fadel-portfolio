import '../css/app.css';
import React from 'react';
import { createRoot } from 'react-dom/client';
import { createInertiaApp } from '@inertiajs/react';
import { MotionConfig } from 'framer-motion';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { UiProvider } from '@/Contexts/UiContext';
import { MainLayout } from '@/Layouts/MainLayout';

const appName = import.meta.env.VITE_APP_NAME || 'FADEL.DEV';

type PageComponentWithLayout = React.ComponentType<any> & {
    layout?: (page: React.ReactNode) => React.ReactNode;
};

interface PageModule {
    default: PageComponentWithLayout;
}

createInertiaApp({
    title: (title) => (title ? `${title} — ${appName}` : `${appName} — Muhammad Fadel Sentosa`),
    resolve: async (name) => {
        const page = await resolvePageComponent<PageModule>(
            `./Pages/${name}.tsx`,
            import.meta.glob<PageModule>('./Pages/**/*.tsx')
        );
        page.default.layout ??= (pageNode) => <MainLayout>{pageNode}</MainLayout>;
        return page.default;
    },
    setup({ el, App, props }) {
        if (!el) return;
        const root = createRoot(el);
        root.render(
            <MotionConfig reducedMotion="user">
                <UiProvider>
                    <App {...props} />
                </UiProvider>
            </MotionConfig>
        );
    },
    progress: {
        color: '#22D3EE',
        showSpinner: false,
    },
});
