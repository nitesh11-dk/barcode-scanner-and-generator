"use client";

import React, { useEffect, useState, useRef } from "react";
import { Html5Qrcode } from "html5-qrcode";

export default function BarcodeScanner() {
    const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
    const [selectedDevice, setSelectedDevice] = useState<string | null>(null);
    const [scannerOpen, setScannerOpen] = useState(false);
    const scannerRef = useRef<Html5Qrcode | null>(null);

    // detect cameras
    useEffect(() => {
        navigator.mediaDevices
            .getUserMedia({ video: true })
            .then((stream) => {
                stream.getTracks().forEach((track) => track.stop());
                return navigator.mediaDevices.enumerateDevices();
            })
            .then((mediaDevices) => {
                const videoDevices = mediaDevices.filter((d) => d.kind === "videoinput");
                setDevices(videoDevices);

                const rearCamera = videoDevices.find((d) =>
                    /rear|back|environment/i.test(d.label)
                );
                setSelectedDevice(rearCamera?.deviceId || videoDevices[0]?.deviceId || null);
            })
            .catch((err) => {
                console.error("Camera access denied:", err);
                alert("Please allow camera access in browser settings.");
            });
    }, []);

    // start/stop scanner
    useEffect(() => {
        if (!scannerOpen || !selectedDevice) return;

        const html5QrCode = new Html5Qrcode("reader");

        html5QrCode
            .start(
                { deviceId: { exact: selectedDevice } },
                { fps: 10, qrbox: { width: 250, height: 250 } },
                (decodedText) => {
                    alert(`Scanned: ${decodedText}`);
                    setScannerOpen(false);
                },
                (errorMessage) => {
                    if (!/NotFoundException/i.test(errorMessage)) {
                        console.warn("Scan error:", errorMessage);
                    }
                }
            )
            .then(() => {
                scannerRef.current = html5QrCode;
            })
            .catch((err) => console.error("Unable to start scanner:", err));

        return () => {
            if (scannerRef.current) {
                scannerRef.current
                    .stop()
                    .then(() => scannerRef.current?.clear())
                    .catch(() => { });
            }
        };
    }, [scannerOpen, selectedDevice]);

    return (
        <div className="p-2 w-full max-w-md mx-auto">
            {/* Camera selector */}
            {devices.length > 1 && (
                <select
                    value={selectedDevice || ""}
                    onChange={(e) => setSelectedDevice(e.target.value)}
                    className="border p-2 rounded mb-4 w-full"
                >
                    {devices.map((device, i) => (
                        <option key={i} value={device.deviceId}>
                            {device.label || `Camera ${i + 1}`}
                        </option>
                    ))}
                </select>
            )}

            {/* Toggle button */}
            <button
                onClick={() => setScannerOpen((prev) => !prev)}
                className="bg-blue-500 text-white py-2 px-4 rounded mb-4 w-full"
            >
                {scannerOpen ? "Close Scanner" : "Open Scanner"}
            </button>

            {/* Scanner container */}
            {scannerOpen && (
                <div
                    id="reader"
                    style={{
                        width: "100%",
                        maxWidth: 300,
                        aspectRatio: "1 / 1",
                        border: "1px solid #ccc",
                        margin: "0 auto",
                    }}
                />
            )}
        </div>
    );
}
