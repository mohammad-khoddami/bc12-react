import Link from "next/link";
import "./globals.css";

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="en" className="h-full antialiased">
            <header>
                <nav>
                    <Link href="blog">Blog</Link>
                </nav>
            </header>
            <body className="min-h-full flex flex-col">{children}</body>
        </html>
    );
}
