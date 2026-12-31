"use client";

import { CvPdfUrl } from "@/constants/resources";
import {
  Download,
  ExternalLink,
  FileText,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import React, { useEffect, useRef, useState } from "react";

interface PdfViewport {
  width: number;
  height: number;
  convertToViewportPoint: (x: number, y: number) => [number, number];
}

interface PdfAnnotation {
  subtype?: string;
  url?: string;
  rect?: [number, number, number, number];
}

interface PdfRenderTask {
  promise: Promise<void>;
  cancel: () => void;
}

interface PdfPageProxy {
  getViewport: (params: { scale: number }) => PdfViewport;
  render: (params: {
    canvas: HTMLCanvasElement;
    viewport: PdfViewport;
    transform?: number[];
  }) => PdfRenderTask;
  getAnnotations: () => Promise<PdfAnnotation[]>;
}

interface PdfDocumentProxy {
  numPages: number;
  getPage: (pageNumber: number) => Promise<PdfPageProxy>;
}

interface PdfDocumentLoadingTask {
  promise: Promise<PdfDocumentProxy>;
  destroy: () => Promise<void>;
}

interface PdfJsLib {
  getDocument: (src: { url: string }) => PdfDocumentLoadingTask;
}

declare global {
  interface Window {
    __pdfjsLib?: PdfJsLib;
  }
}

interface LinkBox {
  id: string;
  url: string;
  leftPct: number;
  topPct: number;
  widthPct: number;
  heightPct: number;
}

function isSafeLink(url: string): boolean {
  return /^(https?:|mailto:|tel:)/i.test(url);
}

const PdfPageCanvas = ({
  pdfDoc,
  pageNumber,
  targetWidth,
}: {
  pdfDoc: PdfDocumentProxy;
  pageNumber: number;
  targetWidth: number;
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [links, setLinks] = useState<LinkBox[]>([]);

  useEffect(() => {
    let cancelled = false;
    let renderTask: PdfRenderTask | null = null;

    const renderPage = async () => {
      if (!canvasRef.current || targetWidth <= 0) return;

      try {
        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled || !canvasRef.current) return;

        const unscaledViewport = page.getViewport({ scale: 1 });
        const scale = targetWidth / unscaledViewport.width;
        const viewport = page.getViewport({ scale });
        const outputScale = Math.min(window.devicePixelRatio || 1, 3);

        const canvas = canvasRef.current;
        canvas.width = Math.floor(viewport.width * outputScale);
        canvas.height = Math.floor(viewport.height * outputScale);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        renderTask = page.render({
          canvas,
          viewport,
          transform:
            outputScale !== 1
              ? [outputScale, 0, 0, outputScale, 0, 0]
              : undefined,
        });

        await renderTask.promise;
        if (cancelled) return;

        const annotations = await page.getAnnotations();
        if (cancelled) return;

        const computedLinks: LinkBox[] = [];
        annotations.forEach((ann, index) => {
          if (
            ann.subtype === "Link" &&
            ann.url &&
            isSafeLink(ann.url) &&
            ann.rect &&
            ann.rect.length === 4
          ) {
            const [x1, y1] = viewport.convertToViewportPoint(
              ann.rect[0],
              ann.rect[1]
            );
            const [x2, y2] = viewport.convertToViewportPoint(
              ann.rect[2],
              ann.rect[3]
            );
            const left = Math.min(x1, x2);
            const top = Math.min(y1, y2);
            const width = Math.abs(x2 - x1);
            const height = Math.abs(y2 - y1);

            computedLinks.push({
              id: `${pageNumber}-${index}`,
              url: ann.url,
              leftPct: (left / viewport.width) * 100,
              topPct: (top / viewport.height) * 100,
              widthPct: (width / viewport.width) * 100,
              heightPct: (height / viewport.height) * 100,
            });
          }
        });
        setLinks(computedLinks);
      } catch (err: unknown) {
        if (
          err &&
          typeof err === "object" &&
          "name" in err &&
          (err as { name?: string }).name === "RenderingCancelledException"
        ) {
          return;
        }
        console.error("Failed to render PDF page:", err);
      }
    };

    renderPage();

    return () => {
      cancelled = true;
      if (renderTask) {
        renderTask.cancel();
      }
    };
  }, [pdfDoc, pageNumber, targetWidth]);

  return (
    <div className="relative bg-white shadow-xl rounded-md overflow-hidden shrink-0">
      <canvas ref={canvasRef} className="block max-w-none" />
      {links.map((link) => (
        <a
          key={link.id}
          href={link.url}
          target={link.url.startsWith("mailto:") ? undefined : "_blank"}
          rel={link.url.startsWith("mailto:") ? undefined : "noopener noreferrer"}
          aria-label={link.url}
          style={{
            left: `${link.leftPct}%`,
            top: `${link.topPct}%`,
            width: `${link.widthPct}%`,
            height: `${link.heightPct}%`,
          }}
          className="absolute hover:bg-blue-500/15 rounded-xs transition-colors"
        />
      ))}
    </div>
  );
};

const CvViewer = () => {
  const viewerContainerRef = useRef<HTMLDivElement | null>(null);
  const [pdfLibReady, setPdfLibReady] = useState(false);
  const [pdfDoc, setPdfDoc] = useState<PdfDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (window.__pdfjsLib) {
      setPdfLibReady(true);
      return;
    }

    const onReady = () => {
      if (window.__pdfjsLib) {
        setPdfLibReady(true);
      }
    };

    const onError = () => {
      setError("Failed to initialize PDF viewer.");
      setLoading(false);
    };

    window.addEventListener("pdfjs-ready", onReady);

    let script = document.querySelector<HTMLScriptElement>(
      'script[data-pdfjs-bridge="true"]'
    );
    if (!script) {
      script = document.createElement("script");
      script.type = "module";
      script.src = "/pdf-bridge.mjs";
      script.dataset.pdfjsBridge = "true";
      script.addEventListener("error", onError);
      document.head.appendChild(script);
    }

    if (window.__pdfjsLib) {
      setPdfLibReady(true);
    }

    return () => {
      window.removeEventListener("pdfjs-ready", onReady);
      script?.removeEventListener("error", onError);
    };
  }, []);

  useEffect(() => {
    const el = viewerContainerRef.current;
    if (!el) return;

    const updateWidth = () => {
      setContainerWidth(el.clientWidth);
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!pdfLibReady || !window.__pdfjsLib) return;

    let cancelled = false;
    let loadingTask: PdfDocumentLoadingTask | null = null;

    const loadDocument = async () => {
      setLoading(true);
      setError(null);
      try {
        loadingTask = window.__pdfjsLib!.getDocument({ url: CvPdfUrl });
        const doc = await loadingTask.promise;
        if (cancelled) {
          return;
        }
        setPdfDoc(doc);
        setNumPages(doc.numPages);
      } catch (err) {
        if (!cancelled) {
          console.error("Error loading CV PDF:", err);
          setError("Could not load the PDF preview.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadDocument();

    return () => {
      cancelled = true;
      loadingTask?.destroy().catch(() => {});
    };
  }, [pdfLibReady]);

  const baseWidth =
    containerWidth > 0 ? Math.min(Math.max(containerWidth, 260), 880) : 0;
  const pageWidth = Math.floor(baseWidth * zoom);

  return (
    <section className="w-full py-2 flex flex-col gap-4">
      <div className="border border-neutral-800 rounded-2xl overflow-hidden bg-neutral-950/60">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 p-4 border-b border-neutral-800">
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
            <div className="inline-flex items-center border border-neutral-700 rounded-xl overflow-hidden">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.25).toFixed(2)))}
                disabled={zoom <= 0.75}
                aria-label="Zoom out"
                className="px-2.5 py-1.5 text-sm hover:bg-neutral-800 disabled:opacity-40 transition-colors cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                title="Reset zoom to fit width"
                className="px-2.5 py-1.5 text-xs sm:text-sm border-x border-neutral-700 hover:bg-neutral-800 transition-colors cursor-pointer min-w-[54px] text-center"
              >
                {Math.round(zoom * 100)}%
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(2, +(z + 0.25).toFixed(2)))}
                disabled={zoom >= 2}
                aria-label="Zoom in"
                className="px-2.5 py-1.5 text-sm hover:bg-neutral-800 disabled:opacity-40 transition-colors cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              {zoom !== 1 && (
                <button
                  type="button"
                  onClick={() => setZoom(1)}
                  aria-label="Fit width"
                  title="Fit width"
                  className="px-2 py-1.5 text-sm border-l border-neutral-700 hover:bg-neutral-800 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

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

        <div className="w-full bg-neutral-900/70 p-2 sm:p-4 overflow-x-auto min-h-[420px]">
          <div ref={viewerContainerRef} className="w-full">
            <div className="flex flex-col items-center justify-center gap-4 w-fit min-w-full">
              {loading && (
                <p className="text-gray-400 py-16 text-center">Loading CV...</p>
              )}

              {error && !loading && (
                <div className="flex flex-col items-center justify-center gap-4 py-12 px-4 text-center">
                  <FileText className="w-10 h-10 text-gray-400" />
                  <p className="text-gray-300">{error}</p>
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
              )}

              {!loading &&
                !error &&
                pdfDoc &&
                pageWidth > 0 &&
                Array.from({ length: numPages }, (_, idx) => (
                  <PdfPageCanvas
                    key={idx + 1}
                    pdfDoc={pdfDoc}
                    pageNumber={idx + 1}
                    targetWidth={pageWidth}
                  />
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CvViewer;
