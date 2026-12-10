import '../css/app.css';
import { createInertiaApp } from '@inertiajs/react';
import { hydrateRoot, createRoot } from 'react-dom/client';
createInertiaApp({ resolve: async name => { const pages = import.meta.glob('./Pages/**/*.tsx'); const page = await pages[`./Pages/${name}.tsx`]() as { default: React.ComponentType }; return page.default; }, setup({el, App, props}) { const app = <App {...props}/>; if(el.hasChildNodes()) hydrateRoot(el,app); else createRoot(el).render(app); } });
