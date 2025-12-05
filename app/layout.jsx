export const metadata = {
  title: "AI Blog Content Creation: Elevate Your Blog with MyWebsite",
  description: "Discover how MyWebsite can help you create professional-grade blog posts using AI. Save time and grow your audience effortlessly."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;900&display=swap" rel="stylesheet" />
      </head>
      <body style={{ margin: 0, fontFamily: 'Inter' }}>{children}</body>
    </html>
  );
}