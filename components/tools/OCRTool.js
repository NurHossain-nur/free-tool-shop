// components/OCRTool.js
"use client"; // if using Next.js 13+ App Router

import { useState } from "react";

export default function OCRTool() {
  const [image, setImage] = useState(null);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    setImage(URL.createObjectURL(file));
    setLoading(true);
    setText("");

    const formData = new FormData();
    formData.append("image", file);

    try {
  const res = await fetch("http://localhost:5000/ocr", {
    method: "POST",
    body: formData,
  });

  console.log("Response status:", res.status);

  const data = await res.json();
  console.log("Response data:", data);

  if (!res.ok || !data.text) {
    throw new Error("OCR failed");
  }

  setText(data.text);
} catch (err) {
  console.error("OCR error:", err);
  alert("Failed to recognize handwriting.");
} finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "40px auto", padding: 20 }}>
      <h1>✍️ Handwriting OCR (TrOCR)</h1>
      <input type="file" accept="image/*" onChange={handleUpload} />

      {image && (
        <div style={{ marginTop: 20 }}>
          <img src={image} alt="preview" style={{ maxWidth: "100%" }} />
        </div>
      )}

      {loading ? (
        <p>⏳ Recognizing handwriting...</p>
      ) : (
        text && (
          <div style={{ marginTop: 20 }}>
            <textarea value={text} rows={10} style={{ width: "100%" }} readOnly />
          </div>
        )
      )}
    </div>
  );
}

