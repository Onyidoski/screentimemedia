import type { Metadata } from "next";
import WorkIndex from "@/components/work-index";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected projects from ScreenTime Media: video editing, graphic design, photography, videography, motion design and thumbnail design.",
};

export default function WorkPage() {
  return <WorkIndex />;
}
