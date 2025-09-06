"use client";

import { useState, useRef } from "react";
import Barcode from "react-barcode";
import html2canvas from "html2canvas";

export default function BarcodeGenerator() {
    const [code, setCode] = useState<string | null>(null);
    const barcodeRef = useRef<HTMLDivElement>(null);

    // Generate random 8-char alphanumeric
    const generateCode = () => {
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
        let result = "";
        for (let i = 0; i < 8; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        setCode(result);
    };

    // Download barcode as PNG
    const downloadBarcode = async () => {
        if (!barcodeRef.current || !code) return;
        try {
            const canvas = await html2canvas(barcodeRef.current, {
                backgroundColor: "#ffffff",
                scale: 2,
            });
            const link = document.createElement("a");
            link.download = `barcode_${code}.png`;
            link.href = canvas.toDataURL("image/png");
            link.click();
        } catch (error) {
            console.error("Error downloading barcode:", error);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex  justify-center p-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow p-6 space-y-6">
                <h1 className="text-xl font-bold text-gray-800 text-center">
                    Barcode Generator
                </h1>

                {/* Generate button */}
                <button
                    onClick={generateCode}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium"
                >
                    Generate Random Code
                </button>

                {/* Barcode Display */}
                {code && (
                    <div className="space-y-4 text-center">
                        <div
                            className="bg-white p-4 border rounded-lg inline-block"
                            ref={barcodeRef}
                        >
                            <Barcode
                                value={code}
                                format="CODE128"
                                width={2}
                                height={100}
                                fontSize={16}
                                displayValue={true}
                                background="#ffffff"
                                lineColor="#000000"
                                margin={10}
                            />
                        </div>

                        <button
                            onClick={downloadBarcode}
                            className="w-full border border-gray-300 py-2 px-4 rounded-lg text-gray-700 hover:bg-gray-100 font-medium"
                        >
                            Download Barcode
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
