import { useState } from 'react';
import { Routes, Route } from "react-router-dom";
import StudioEditor from '@grapesjs/studio-sdk/react';
import '@grapesjs/studio-sdk/style';
import LoginSignup from './LoginSignup.jsx';
import Home from './Home.jsx';
import QRScreen from './Qr.jsx'

export default function App() {
  const [showBuilder, setShowBuilder] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100dvh' }}>
      <style>{`body { margin: 0 }`}</style>

      {/* Toggle button */}
      <button onClick={() => setShowBuilder(prev => !prev)}>
        {showBuilder ? 'Show Login Page' : 'Show UI Builder'}
      </button>

      {/* Routing */}
      {!showBuilder && (
        <Routes>
          <Route path="/" element={<LoginSignup />} />
          <Route path="/home" element={<Home />} />
          <Route path="/qr" element={<QRScreen />} />
        </Routes>
      )}

    {/* Grapesjs editor */}
      {showBuilder && (
        <StudioEditor
          style={{ flexGrow: 1 }}
          options={{
            onReady: editor => (window.editor = editor),
            gjsOptions: { storageManager: false },
            licenseKey: 'YOUR_LICENSE_KEY',
            project: {
              type: 'web',
              default: {
                pages: [
                  { name: 'Home', component: '<h1>Home page</h1>' },
                  { name: 'About', component: '<h1>About page</h1>' },
                  { name: 'Contact', component: '<h1>Contact page</h1>' },
                ]
              },
            }
          }}
        />
      )}
    </div>
  );
}
