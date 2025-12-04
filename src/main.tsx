import { createRoot } from 'react-dom/client';
import 'font-awesome/css/font-awesome.min.css';
import './index.css';
import App from './App.tsx';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';


const client = new QueryClient();

createRoot(document.getElementById('root')!).render(
    <QueryClientProvider client={client}>
        <App />
    </QueryClientProvider>
)
