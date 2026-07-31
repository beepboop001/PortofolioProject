import './Portal.css'
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import QRScreen from "./Qr.jsx";

{/* 2fa box layout*/}
function ModalContent({ onClose }) {
  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <button onClick={onClose}>Close</button>
        <QRScreen />
      </div>
    </div>
  );
}

{/* create pop up with QR code*/}
export default function PortalExample() {
    const [showQR, setShowQR] = useState(false);

    {/* only show qr code on a new account*/}
    useEffect(() => {
        const firstTime = localStorage.getItem("firstTime");
        if (firstTime === "true") {
            setShowQR(true);
            localStorage.removeItem("firstTime");
        }
    }, []);

    return (
        <>
            {/* have the qr code always open until user closes*/}
            {showQR && createPortal(
                <ModalContent onClose={() => setShowQR(false)} />,
            document.body
            )}
        </>
    );
}
