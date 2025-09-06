"use client";

import React from "react";
import BarcodeScanner from "@/components/Barcode-Scanner";
import BarcodeGenerator from "@/components/GenearteBarcode";

const Page = () => {
  return (
    <div className="p-4 min-h-screen bg-gray-50 text-black">
      <h1 className="text-2xl font-bold mb-6 text-center">
        Page - This is the home route
      </h1>

      <div className="flex flex-col md:flex-row gap-6 items-stretch justify-center">
        {/* Scanner */}
        <div className="flex-1 bg-white shadow rounded-xl p-4">
          <h2 className="text-lg font-semibold mb-4 text-center">
            Barcode Scanner
          </h2>
          <BarcodeScanner />
        </div>

        {/* Generator */}
        <div className="flex-1 bg-white shadow rounded-xl p-4">
          <h2 className="text-lg font-semibold mb-4 text-center">
            Barcode Generator
          </h2>
          <BarcodeGenerator />
        </div>
      </div>
    </div>
  );
};

export default Page;
