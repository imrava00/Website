import { createRoot } from 'react-dom/client';
import 'katex/dist/katex.min.css';
import 'katex/contrib/mhchem';
import { installReactTranslateDomGuard } from './utils/googleTranslate';
import App from './App.tsx';
import './index.css';

installReactTranslateDomGuard();

createRoot(document.getElementById('root')!).render(<App />);
