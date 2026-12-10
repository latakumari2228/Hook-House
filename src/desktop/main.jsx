import { createRoot } from 'react-dom/client';
import DesktopPage from './DesktopPage.jsx';
import './desktop.css';
import smoothVideos from '../lib/smoothVideos.js';

createRoot(document.getElementById('root')).render(<DesktopPage />);
smoothVideos();
