import { createRoot } from 'react-dom/client';
import 'katex/dist/katex.min.css';
import 'katex/contrib/mhchem';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);
