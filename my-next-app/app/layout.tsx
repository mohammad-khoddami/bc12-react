import Link from "next/link";
import "./globals.css";

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="en" className="h-full antialiased">
            <header className="w-full h-10 bg-gray-600">
                <nav className="px-4 flex gap-6">
                    <Link href="blog" className="active:text-red-500">
                        Blog
                    </Link>
                    <Link href="product" className="active:text-red-500">
                        Product
                    </Link>
                    <Link
                        href="product-loading"
                        className="active:text-red-500"
                    >
                        ProductLoading
                    </Link>
                    <Link href="product-cache" className="active:text-red-500">
                        ProductCache
                    </Link>
                    <Link
                        href="product-revalidate-cache"
                        className="active:text-red-500"
                    >
                        ProductRevalidateCache
                    </Link>
                </nav>
            </header>
            <body className="min-h-full flex flex-col">{children}</body>
        </html>
    );
}
