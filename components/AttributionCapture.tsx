"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

import { captureAttribution } from "@/lib/attribution";

/** Renders nothing. Records the ad click id / UTM tags of the current visit. */
export default function AttributionCapture() {
  const pathname = usePathname();
  useEffect(() => {
    captureAttribution();
  }, [pathname]);
  return null;
}
