import { pdfjs } from "react-pdf";
import workerSrc from "pdfjs-dist/build/pdf.worker.min.mjs?url";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
	workerSrc,
	window.location.origin,
).toString();

// ⛔ Disable implicit worker auto-loading
pdfjs.GlobalWorkerOptions.workerPort = null;
