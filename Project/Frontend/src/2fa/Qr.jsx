import { useEffect, useState } from "react";
import './Portal.css'

{/* Generates a Qr code*/}
export default function QRScreen() {
    const [qrUrl, setQrUrl] = useState(null);

    {/*qenerate a Qr url using a given username*/}
    useEffect(() => {
        const username = localStorage.getItem("username");
        if (username) {
            setQrUrl(`http://localhost:5000/totp-qr/${username}`);
        }
    }, []);

    {/*Display the Qr code and tell the user to use it*/}
    return (
        <div>
            <h1>Scan this QR code to enable 2FA</h1>
            {qrUrl && <img className = "Qrcode" src={qrUrl} alt="TOTP QR Code" />}
        </div>
    );
}
