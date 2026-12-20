import type { Metadata } from "next";
import DetailPage from "@/components/DetailPage";

export const metadata: Metadata = {
  title: "Education | Thomas Gentilhomme",
};

export default function Page() {
  return <DetailPage section="education" />;
}
