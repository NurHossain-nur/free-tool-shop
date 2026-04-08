"use client";

import dynamic from "next/dynamic";
import React from "react";

// ⛔ SSR not allowed in server files, so we move it here
const QrCodeGenerator = dynamic(() => import("@/components/tools/QrCodeGenerator"), {
  ssr: false,
  loading: () => <p>Loading generator...</p>,
});

const ClientWrapper = () => {
  return <QrCodeGenerator />;
};

export default ClientWrapper;