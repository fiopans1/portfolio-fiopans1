import { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { Download } from "lucide-react";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import Seo from "@/components/Seo";
import { Button } from "@/components/ui/button";
import Container from "@/components/ui/container";
import LoadingState from "@/components/ui/loading-state";
import PageHeader from "@/components/ui/page-header";
import useElementWidth from "@/hooks/useElementWidth";
import { breadcrumbJsonLd } from "@/data/seo";
import pdf from "@/assets/CV.pdf";

pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.mjs`;

const PDF_PAGE_WIDTH = 612;
const PDF_OPTIONS = {
  cMapUrl: `https://cdn.jsdelivr.net/npm/pdfjs-dist@${pdfjs.version}/cmaps/`,
  cMapPacked: true,
};

function ResumePage() {
  const [numPages, setNumPages] = useState(null);
  const [viewerRef, viewerWidth] = useElementWidth();

  const scale =
    viewerWidth > 0 ? Math.min(1.2, viewerWidth / PDF_PAGE_WIDTH) : 0.8;

  return (
    <Container className="pb-24 pt-12 sm:pt-16">
      <Seo
        title="Resume"
        description="View and download the CV of Diego Suárez Ramos – Backend Developer specialized in Java, Spring Boot, Spring Security, and data, with frontend skills and advanced AI-assisted workflows."
        url="/resume"
        keywords="Diego Suárez Ramos CV, fiopans1 resume, backend developer CV, Java Spring Boot resume, Spring Security, jQuery, AI-assisted development"
        jsonLd={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Resume", path: "/resume" },
        ])}
      />

      <PageHeader
        title="Resume"
        description="A one-page overview of my backend experience, frontend range, and AI-assisted workflow."
        action={
          <Button asChild size="sm">
            <a href={pdf} target="_blank" rel="noopener noreferrer">
              <Download aria-hidden="true" />
              Download CV
            </a>
          </Button>
        }
      />

      <div className="mt-10 rounded-[18px] border border-border bg-card p-3 sm:p-6">
        <div
          ref={viewerRef}
          role="region"
          aria-label="CV preview"
          className="flex justify-center overflow-hidden"
        >
          <Document
            file={pdf}
            onLoadSuccess={({ numPages: pages }) => setNumPages(pages)}
            loading={<LoadingState label="Loading CV…" className="py-12" />}
            error={
              <p className="py-16 text-center text-sm leading-6 text-muted-foreground">
                The CV preview could not be loaded.{" "}
                <a
                  href={pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary underline decoration-primary/30 underline-offset-4"
                >
                  Open the PDF in a new tab
                </a>
                .
              </p>
            }
            options={PDF_OPTIONS}
            className="flex flex-col items-center gap-6"
          >
            {numPages &&
              Array.from({ length: numPages }, (_, index) => (
                <Page
                  key={index + 1}
                  pageNumber={index + 1}
                  scale={scale}
                  renderTextLayer={false}
                  renderAnnotationLayer={false}
                  className="overflow-hidden rounded-sm shadow-sm"
                />
              ))}
          </Document>
        </div>
      </div>

      <div className="mt-8 flex justify-center">
        <Button asChild variant="outline">
          <a href={pdf} target="_blank" rel="noopener noreferrer">
            <Download aria-hidden="true" />
            Download CV
          </a>
        </Button>
      </div>
    </Container>
  );
}

export default ResumePage;
