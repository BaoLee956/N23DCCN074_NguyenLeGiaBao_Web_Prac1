import "./globals.css";
import Header from "../components/Header";

export const metadata = {
  title: "MyBlog",
  description: "Blog Listing Page",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        <Header />
        {children}
      </body>
    </html>
  );
}
