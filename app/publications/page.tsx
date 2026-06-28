import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { PublicationsExplorer } from "@/components/PublicationsExplorer";

export const metadata: Metadata = {
  title: "Publications",
  description:
    "Peer-reviewed journal articles, conference papers, and preprints in mathematical biology, epidemiology, and applied mathematics.",
};

export default function PublicationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Publications"
        title="Selected publications"
        description="Search and filter peer-reviewed articles, conference papers, and preprints. Each entry links to its DOI and exports a BibTeX citation."
      />
      <Container className="py-12">
        <PublicationsExplorer />
      </Container>
    </>
  );
}
