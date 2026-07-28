import QRCode from "qrcode";

export const generateQRCode = async (bookingId) => {
  try {
    const bookingUrl = `${window.location.origin}/booking/${bookingId}`;

    const qrImage = await QRCode.toDataURL(bookingUrl);

    return qrImage;
  } catch (error) {
    console.error(error);
    return null;
  }
};