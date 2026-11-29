import type { Metadata } from "next";
import { SidselThomsenContent } from "./content";

export const metadata: Metadata = {
  title: "Sidsel Thomsen — Misha",
  description: "Sidsel Thomsen es una marca peruana de ropa de dormir que trabaja con algodón Pima.",
};

export default function SidselThomsen() {
  return <SidselThomsenContent />;
}
