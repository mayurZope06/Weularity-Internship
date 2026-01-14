"use client";

import useScrollToTop from "@/hooks/useScrollToTop";
import type { ReactNode } from "react";

export default function ScrollToTopProvider(): ReactNode {
  useScrollToTop();
  return null;
}
