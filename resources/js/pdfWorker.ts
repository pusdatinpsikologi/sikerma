import { pdfjs } from "react-pdf";
import workerSrc from "pdfjs-dist/legacy/build/pdf.worker.min.mjs?url";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
	workerSrc,
	import.meta.env.BASE_URL,
).toString();

pdfjs.GlobalWorkerOptions.workerSrc = workerSrc;
