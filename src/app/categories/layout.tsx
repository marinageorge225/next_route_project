import Link from "next/link";
import React from "react";

export default function layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <div className="flex justify-between items-center container mx-auto gap-7">
        <div className="">
          <ul className="flex gap-5 text-lg bg-gray-900 text-white">
            <li>
              <Link href="/categories/men">Men</Link>
            </li>
            <li>
              <Link href="/categories/women">Women</Link>
            </li>
          </ul>
        </div>
        <div className="flex bg-gray-200 gow">{children}</div>
      </div>
    </>
  );
}
