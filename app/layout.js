import "./globals.css";

export const metadata = {
  title: "SMART OPD",
  description: "ระบบบริการผู้ป่วยนอกออนไลน์",
};

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
