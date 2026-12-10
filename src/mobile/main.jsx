import { createRoot } from 'react-dom/client';
import MobilePage from './MobilePage.jsx';
import './mobile.css';
import smoothVideos from '../lib/smoothVideos.js';

createRoot(document.getElementById('root')).render(<MobilePage />);
smoothVideos();
