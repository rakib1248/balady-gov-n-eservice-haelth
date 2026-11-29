import QRCode from "qrcode";

// The payload is the existing public verification URL. Keep its token and
// error correction unchanged; only render it in sharp black on white.
export function certificateQrDataUrl(verificationUrl: string) {
  return QRCode.toDataURL(verificationUrl, {
    errorCorrectionLevel: "H",
    margin: 4,
    width: 960,
    type: "image/png",
    color: { dark: "#000000", light: "#ffffff" },
  });
}
