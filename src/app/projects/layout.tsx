import { BackToTop } from "@/components/project/BackToTop";
import { NextProject } from "@/components/project/NextProject";

export default function ProjectLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <NextProject />
      <BackToTop />
    </>
  );
}
