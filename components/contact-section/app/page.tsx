"use client"

import { useState, useRef } from "react";
import MonochromeContactSection from "../monochrome-contact-section";
import { motion, AnimatePresence } from "framer-motion";

declare global {
  interface Window {
    onCenterCircleClick?: () => void;
  }
}

export default function Page() {
  return (
    <main className="min-h-screen relative">
      <MonochromeContactSection />
    </main>
  );
}
