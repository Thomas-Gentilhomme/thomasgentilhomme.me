import type { Metadata } from "next";
import DetailPage from "@/components/DetailPage";

export const metadata: Metadata = {
  title: "Experience | Thomas Gentilhomme",
};

export default function Page() {
  return <DetailPage section="experience" />;
}
