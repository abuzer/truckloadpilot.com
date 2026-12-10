import { createInertiaApp } from '@inertiajs/react';
import createServer from '@inertiajs/react/server';
import { renderToString } from 'react-dom/server';

const port = Number(process.env.INERTIA_SSR_PORT ?? 13716);
if (!Number.isInteger(port) || port < 1024 || port > 65535) {
    throw new Error('INERTIA_SSR_PORT must be an integer between 1024 and 65535.');
}

createServer(page => createInertiaApp({
    page,
    render: renderToString,
    resolve: name => {
        const pages = import.meta.glob('./Pages/**/*.tsx', { eager: true }) as Record<string, { default: React.ComponentType }>;
        return pages[`./Pages/${name}.tsx`].default;
    },
    setup: ({ App, props }) => <App {...props} />,
}), { port });
