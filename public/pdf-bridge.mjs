import * as pdfjsLib from "/pdf.min.mjs";

pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
window.__pdfjsLib = pdfjsLib;
window.dispatchEvent(new CustomEvent("pdfjs-ready"));
