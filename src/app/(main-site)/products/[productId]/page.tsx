"use client";
import { useParams } from "next/navigation";
import React from "react";

export default function ProductDetails() {
  const { productId } = useParams();
  console.log(productId);

  return <div>ProductDetails</div>;
}
