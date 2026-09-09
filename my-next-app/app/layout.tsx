import Link from "next/link";
import "./globals.css";
import localFont from "next/font/local";

const myFont = localFont({
    src: "../public/fonts/zoomit.woff2",
    display: "swap",
});

export default function RootLayout({ children }: LayoutProps<"/">) {
    console.log(myFont);
    return (
        <html lang="en" className="h-full antialiased">
            <body className={`${myFont.className} min-h-full flex flex-col`}>
                <header className="w-full h-10 bg-gray-600">
                    <nav className="px-4 flex gap-6">
                        <Link href="/blog" className="active:text-red-500">
                            Blog
                        </Link>
                        <Link href="/product" className="active:text-red-500">
                            Product
                        </Link>
                        <Link
                            href="/product-loading"
                            className="active:text-red-500"
                        >
                            ProductLoading
                        </Link>
                        <Link
                            href="/product-cache"
                            className="active:text-red-500"
                        >
                            ProductCache
                        </Link>
                        <Link
                            href="/product-revalidate-cache"
                            className="active:text-red-500"
                        >
                            ProductRevalidateCache
                        </Link>
                    </nav>
                </header>
                <main>
                    {children}
                    <p>سلام</p>
                </main>
            </body>
        </html>
    );
}
