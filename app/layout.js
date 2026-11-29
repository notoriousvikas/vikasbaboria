import "./globals.css";

export const metadata = {
  title: "Vikas Baboria — Full-Stack Developer | Retro Minecraft RPG World",
  description:
    "Portfolio of Vikas Baboria: Full-Stack Developer building AyuRaksha, getNotify, NAC, and Campux inside an interactive Minecraft × 16-bit RPG world.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0B132B",
};

const init = `try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=Press+Start+2P&family=Yatra+One&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: init }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
