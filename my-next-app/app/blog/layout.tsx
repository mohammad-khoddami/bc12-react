import React from "react";

export default function BlogLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <div className="bg-amber-800">{children}</div>;
}
