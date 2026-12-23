"use client";

import { useState } from "react";
import LiveKitchenModal from "./LiveKitchenModal";

export default function AboutUs() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>Live Kitchen</button>
      <LiveKitchenModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
