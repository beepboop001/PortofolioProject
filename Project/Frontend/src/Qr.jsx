import { useEffect, useState } from "react";

export default function QRScreen() {
  const [qrUrl, setQrUrl] = useState(null);

  useEffect(() => {
    const username = localStorage.getItem("username");
    if (username) {
      setQrUrl(`http://localhost:5000/totp-qr/${username}`);
    }
  }, []);

  return (
    <div>
      <h1>Scan this QR code to enable 2FA</h1>
      {qrUrl && <img src={qrUrl} alt="TOTP QR Code" />}
    </div>
  );
}
