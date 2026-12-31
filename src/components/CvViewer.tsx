import { CvPdfUrl } from "@/constants/resources";
import { Download, ExternalLink, FileText } from "lucide-react";
import React from "react";

const CvViewer = () => {
  return (
    <section className="w-full py-2 flex flex-col gap-4">
      <div className="border border-neutral-800 rounded-2xl overflow-hidden bg-neutral-950/60">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 border-b border-neutral-800">
          <div className="flex items-center gap-2.5 min-w-0">
            <FileText className="w-5 h-5 shrink-0 text-gray-300" />
            <div className="min-w-0">
              <h1 className="text-xl sm:text-2xl font-semibold truncate">
                Curriculum Vitae
              </h1>
              <p className="text-sm text-gray-400 truncate">
                Mehan M — Resume (PDF)
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href={CvPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-sm sm:text-base border border-neutral-700 hover:border-white rounded-xl transition-colors"
            >
              <ExternalLink className="w-4 h-4 shrink-0" />
              <span>Open in New Tab</span>
            </a>
            <a
              href={CvPdfUrl}
              download="Mehan_CV.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-sm sm:text-base rounded-xl bg-white text-black hover:bg-gray-200 transition-colors font-medium"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>Download</span>
            </a>
          </div>
        </div>

        <div className="w-full bg-neutral-900">
          <object
            data={`${CvPdfUrl}#view=FitH`}
            type="application/pdf"
            aria-label="Mehan CV PDF Viewer"
            className="w-full h-[70vh] sm:h-[82vh] min-h-[480px] block"
          >
            <div className="flex flex-col items-center justify-center gap-4 min-h-[320px] p-6 text-center bg-neutral-950">
              <FileText className="w-10 h-10 text-gray-400" />
              <div className="space-y-1 max-w-md">
                <p className="text-base sm:text-lg font-semibold text-white">
                  Inline PDF preview is not supported in this browser.
                </p>
                <p className="text-sm text-gray-400">
                  Open the PDF directly or download a copy to view it.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href={CvPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm border border-white rounded-xl hover:bg-white hover:text-black transition-colors"
                >
                  <ExternalLink className="w-4 h-4 shrink-0" />
                  <span>Open PDF</span>
                </a>
                <a
                  href={CvPdfUrl}
                  download="Mehan_CV.pdf"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm rounded-xl bg-white text-black hover:bg-gray-200 transition-colors font-medium"
                >
                  <Download className="w-4 h-4 shrink-0" />
                  <span>Download CV</span>
                </a>
              </div>
            </div>
          </object>
        </div>
      </div>
    </section>
  );
};

export default CvViewer;
