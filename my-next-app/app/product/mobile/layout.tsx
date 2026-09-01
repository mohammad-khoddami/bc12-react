import React from "react";

export default function MobileLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <div className="bg-white">{children}</div>;
}
