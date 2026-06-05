import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // تأكد أن html هي التي تحمل الكلاس (أو ضعها في body)
    <html lang="en" className="dark"> 
      <body className="bg-white dark:bg-gray-900 text-black dark:text-white">
        {children}
      </body>
    </html>
  );
}
