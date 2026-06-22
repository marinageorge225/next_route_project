import Link from "next/link";
import React from "react";

export default function Navbar() {
  return (
    <>
      <nav className="text-white bg-gray-800 ">
        <div className="container mx-auto flex justify-between items-center ">
          <div className="logo">
            <span className="text-bold">NextJS</span>
          </div>
          <ul className="flex gap-4 p-5">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/products">Products</Link>
            </li>
            <li>
              <Link href="/profile">Profile</Link>
            </li>
            <li>
              <Link href="/categories">Catrgories</Link>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}
