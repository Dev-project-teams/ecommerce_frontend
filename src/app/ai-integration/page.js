"use client";

import Image from "next/image";
import { useState } from "react";
import Tesseract from "tesseract.js";

export default function ImageDataExtraction() {
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  // Call API route to clean + structure text with OpenAI
  const formatWithOpenAI = async (text) => {
    const res = await fetch("/api/open-ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    return res.json();
  };

  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setImage(URL.createObjectURL(file));
    setLoading(true);

    // Step 1: Extract raw text with Tesseract
    const {
      data: { text },
    } = await Tesseract.recognize(file, "eng");

    // Step 2: Send to OpenAI for structuring
    const structured = await formatWithOpenAI(text);

    setResult(structured);
    setLoading(false);
  };

  return (
    <div className="p-6 space-y-4">
      <h2 className="text-xl font-bold">📸 Service Image Data Extraction (with AI)</h2>

      <input
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        className="mb-4"
      />

      {image && (
        <Image
          src={image}
          alt="Uploaded"
          className="max-w-xs rounded shadow"
          width={300}
          height={300}
        />
      )}

      {loading && <p>⏳ Extracting & structuring...</p>}

      {result && (
        <pre className="bg-gray-100 p-4 rounded text-sm overflow-x-auto">
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}
