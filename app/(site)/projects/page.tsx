import type { Metadata } from "next";
import DetailPage from "@/components/DetailPage";

export const metadata: Metadata = {
  title: "Projects | Thomas Gentilhomme",
};

export default function Page() {
  return <DetailPage section="projects" />;
}
