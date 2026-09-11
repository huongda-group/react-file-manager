import {
  FileAudio,
  FileImage,
  FileText,
  FileVideo,
  FileArchive,
  FileCode,
  FileSpreadsheet,
  FilePieChart,
  File,
} from "lucide-react";
import { ReactElement } from "react";
import { AnimatedIcon } from "../components/ui/animated-icon";

export const useFileIcons = (size: number = 24): Record<string, ReactElement> => {
  const renderIcon = (Icon: any, color?: string) => (
    <AnimatedIcon icon={Icon} size={size} color={color} />
  );

  const svgs: Record<string, string> = {
    textFile: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" width="100%" height="100%" viewBox="0 0 256 256" xml:space="preserve">
<g style="stroke: none; stroke-width: 0; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: none; fill-rule: nonzero; opacity: 1;" transform="translate(1.4065934065934016 1.4065934065934016) scale(2.81 2.81)">
	<path d="M 77.474 17.28 L 61.526 1.332 C 60.668 0.473 59.525 0 58.311 0 H 15.742 c -2.508 0 -4.548 2.04 -4.548 4.548 v 80.904 c 0 2.508 2.04 4.548 4.548 4.548 h 58.516 c 2.508 0 4.549 -2.04 4.549 -4.548 V 20.496 C 78.807 19.281 78.333 18.138 77.474 17.28 z M 61.073 5.121 l 12.611 12.612 H 62.35 c -0.704 0 -1.276 -0.573 -1.276 -1.277 V 5.121 z M 15.742 3 h 42.332 v 13.456 c 0 2.358 1.918 4.277 4.276 4.277 h 13.457 v 33.2 H 14.194 V 4.548 C 14.194 3.694 14.888 3 15.742 3 z M 74.258 87 H 15.742 c -0.854 0 -1.548 -0.694 -1.548 -1.548 V 56.934 h 61.613 v 28.519 C 75.807 86.306 75.112 87 74.258 87 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
	<path d="M 34.604 62.687 h -8.816 c -0.829 0 -1.5 0.672 -1.5 1.5 s 0.671 1.5 1.5 1.5 h 2.908 v 15.164 c 0 0.828 0.671 1.5 1.5 1.5 s 1.5 -0.672 1.5 -1.5 V 65.687 h 2.908 c 0.829 0 1.5 -0.672 1.5 -1.5 S 35.432 62.687 34.604 62.687 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
	<path d="M 46.69 72.519 l 4.021 -7.599 c 0.387 -0.731 0.107 -1.64 -0.625 -2.027 c -0.729 -0.385 -1.639 -0.107 -2.027 0.625 l -3.065 5.794 l -3.066 -5.794 c -0.388 -0.732 -1.294 -1.012 -2.027 -0.625 c -0.732 0.388 -1.012 1.296 -0.624 2.027 l 4.02 7.599 l -4.02 7.599 c -0.388 0.731 -0.108 1.64 0.624 2.027 c 0.224 0.118 0.464 0.174 0.7 0.174 c 0.538 0 1.058 -0.29 1.327 -0.799 l 3.066 -5.794 l 3.065 5.794 c 0.27 0.509 0.789 0.799 1.327 0.799 c 0.237 0 0.477 -0.056 0.7 -0.174 c 0.732 -0.388 1.012 -1.296 0.625 -2.027 L 46.69 72.519 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
	<path d="M 64.212 62.687 h -8.815 c -0.828 0 -1.5 0.672 -1.5 1.5 s 0.672 1.5 1.5 1.5 h 2.908 v 15.164 c 0 0.828 0.672 1.5 1.5 1.5 s 1.5 -0.672 1.5 -1.5 V 65.687 h 2.907 c 0.828 0 1.5 -0.672 1.5 -1.5 S 65.04 62.687 64.212 62.687 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
</g>
</svg>`,
    pdfFile: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" width="100%" height="100%" viewBox="0 0 256 256" xml:space="preserve">
<g style="stroke: none; stroke-width: 0; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: none; fill-rule: nonzero; opacity: 1;" transform="translate(1.4065934065934016 1.4065934065934016) scale(2.81 2.81)">
	<path d="M 77.474 17.28 L 61.526 1.332 C 60.668 0.473 59.525 0 58.311 0 H 15.742 c -2.508 0 -4.548 2.04 -4.548 4.548 v 80.904 c 0 2.508 2.04 4.548 4.548 4.548 h 58.516 c 2.508 0 4.549 -2.04 4.549 -4.548 V 20.496 C 78.807 19.281 78.333 18.138 77.474 17.28 z M 61.073 5.121 l 12.611 12.612 H 62.35 c -0.704 0 -1.276 -0.573 -1.276 -1.277 V 5.121 z M 15.742 3 h 42.332 v 13.456 c 0 2.358 1.918 4.277 4.276 4.277 h 13.457 v 33.2 H 14.194 V 4.548 C 14.194 3.694 14.888 3 15.742 3 z M 74.258 87 H 15.742 c -0.854 0 -1.548 -0.694 -1.548 -1.548 V 56.934 h 61.613 v 28.519 C 75.807 86.306 75.112 87 74.258 87 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
	<path d="M 32.116 62.679 h -5.944 c -0.829 0 -1.5 0.672 -1.5 1.5 v 9.854 v 6.748 c 0 0.828 0.671 1.5 1.5 1.5 s 1.5 -0.672 1.5 -1.5 v -5.248 h 4.444 c 2.392 0 4.338 -1.946 4.338 -4.338 v -4.177 C 36.454 64.625 34.508 62.679 32.116 62.679 z M 33.454 71.194 c 0 0.737 -0.6 1.338 -1.338 1.338 h -4.444 v -6.854 h 4.444 c 0.738 0 1.338 0.601 1.338 1.339 V 71.194 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
	<path d="M 46.109 82.28 h -5.652 c -0.829 0 -1.5 -0.672 -1.5 -1.5 V 64.179 c 0 -0.828 0.671 -1.5 1.5 -1.5 h 5.652 c 2.553 0 4.63 2.077 4.63 4.63 V 77.65 C 50.739 80.203 48.662 82.28 46.109 82.28 z M 41.957 79.28 h 4.152 c 0.898 0 1.63 -0.731 1.63 -1.63 V 67.309 c 0 -0.898 -0.731 -1.63 -1.63 -1.63 h -4.152 V 79.28 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
	<path d="M 63.828 62.679 h -8.782 c -0.828 0 -1.5 0.672 -1.5 1.5 V 80.78 c 0 0.828 0.672 1.5 1.5 1.5 s 1.5 -0.672 1.5 -1.5 v -6.801 h 4.251 c 0.828 0 1.5 -0.672 1.5 -1.5 s -0.672 -1.5 -1.5 -1.5 h -4.251 v -5.301 h 7.282 c 0.828 0 1.5 -0.672 1.5 -1.5 S 64.656 62.679 63.828 62.679 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
</g>
</svg>`,
    mdFile: `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 256 256">
  <g fill="currentColor">
    <path d="M77.474 17.28 61.526 1.332A4.54 4.54 0 0 0 58.311 0H15.742a4.548 4.548 0 0 0-4.548 4.548v80.904A4.548 4.548 0 0 0 15.742 90h58.516a4.549 4.549 0 0 0 4.549-4.548V20.496a4.54 4.54 0 0 0-1.333-3.216ZM61.073 5.121l12.611 12.612H62.35a1.276 1.276 0 0 1-1.276-1.277V5.121ZM15.742 3h42.332v13.456a4.277 4.277 0 0 0 4.276 4.277h13.457v33.2H14.194V4.548A1.548 1.548 0 0 1 15.742 3ZM74.258 87H15.742a1.548 1.548 0 0 1-1.548-1.548V56.934h61.613v28.519A1.548 1.548 0 0 1 74.258 87Z" transform="translate(1.4 1.4) scale(2.81)"/>
    <g transform="translate(42 83) scale(0.185)">
      <path d="M145 464v327h96V603l96 120 96-120v188h96V464h-96l-96 120-96-120h-96zM697 464v168h-96l144 159 144-159h-96V464h-96z"/>
    </g>
  </g>
</svg>
`,
    docFile: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" width="100%" height="100%" viewBox="0 0 256 256" xml:space="preserve">
<g style="stroke: none; stroke-width: 0; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: none; fill-rule: nonzero; opacity: 1;" transform="translate(1.4065934065934016 1.4065934065934016) scale(2.81 2.81)">
	<path d="M 77.474 17.28 L 61.526 1.332 C 60.668 0.473 59.525 0 58.311 0 H 15.742 c -2.508 0 -4.548 2.04 -4.548 4.548 v 80.904 c 0 2.508 2.04 4.548 4.548 4.548 h 58.516 c 2.508 0 4.549 -2.04 4.549 -4.548 V 20.496 C 78.807 19.281 78.333 18.138 77.474 17.28 z M 61.073 5.121 l 12.611 12.612 H 62.35 c -0.704 0 -1.276 -0.573 -1.276 -1.277 V 5.121 z M 15.742 3 h 42.332 v 13.456 c 0 2.358 1.918 4.277 4.276 4.277 h 13.457 v 33.2 H 14.194 V 4.548 C 14.194 3.694 14.888 3 15.742 3 z M 74.258 87 H 15.742 c -0.854 0 -1.548 -0.694 -1.548 -1.548 V 56.934 h 61.613 v 28.519 C 75.807 86.306 75.112 87 74.258 87 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
	<path d="M 47.085 82.28 h -4.082 c -2.123 0 -3.85 -1.728 -3.85 -3.851 v -11.9 c 0 -2.123 1.727 -3.851 3.85 -3.851 h 4.082 c 2.123 0 3.851 1.728 3.851 3.851 v 11.9 C 50.936 80.553 49.208 82.28 47.085 82.28 z M 43.003 65.679 c -0.469 0 -0.85 0.382 -0.85 0.851 v 11.9 c 0 0.469 0.381 0.851 0.85 0.851 h 4.082 c 0.469 0 0.851 -0.382 0.851 -0.851 v -11.9 c 0 -0.469 -0.382 -0.851 -0.851 -0.851 H 43.003 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
	<path d="M 31.02 82.28 h -5.653 c -0.829 0 -1.5 -0.672 -1.5 -1.5 V 64.179 c 0 -0.828 0.671 -1.5 1.5 -1.5 h 5.653 c 2.553 0 4.63 2.077 4.63 4.63 V 77.65 C 35.65 80.203 33.573 82.28 31.02 82.28 z M 26.867 79.28 h 4.153 c 0.899 0 1.63 -0.731 1.63 -1.63 V 67.309 c 0 -0.898 -0.731 -1.63 -1.63 -1.63 h -4.153 V 79.28 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
	<path d="M 64.633 82.28 h -5.947 c -2.391 0 -4.336 -1.945 -4.336 -4.336 v -10.93 c 0 -2.391 1.945 -4.336 4.336 -4.336 h 5.947 c 0.828 0 1.5 0.672 1.5 1.5 s -0.672 1.5 -1.5 1.5 h -5.947 c -0.736 0 -1.336 0.6 -1.336 1.336 v 10.93 c 0 0.736 0.6 1.336 1.336 1.336 h 5.947 c 0.828 0 1.5 0.672 1.5 1.5 S 65.461 82.28 64.633 82.28 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
</g>
</svg>`,
    docxFile: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" width="100%" height="100%" viewBox="0 0 256 256" xml:space="preserve">
<g style="stroke: none; stroke-width: 0; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: none; fill-rule: nonzero; opacity: 1;" transform="translate(1.4065934065934016 1.4065934065934016) scale(2.81 2.81)">
	<path d="M 77.474 17.28 L 61.526 1.332 C 60.668 0.473 59.525 0 58.311 0 H 15.742 c -2.508 0 -4.548 2.04 -4.548 4.548 v 80.904 c 0 2.508 2.04 4.548 4.548 4.548 h 58.516 c 2.508 0 4.549 -2.04 4.549 -4.548 V 20.496 C 78.807 19.281 78.333 18.138 77.474 17.28 z M 61.073 5.121 l 12.611 12.612 H 62.35 c -0.704 0 -1.276 -0.573 -1.276 -1.277 V 5.121 z M 15.742 3 h 42.332 v 13.456 c 0 2.358 1.918 4.277 4.276 4.277 h 13.457 v 33.2 H 14.194 V 4.548 C 14.194 3.694 14.888 3 15.742 3 z M 74.258 87 H 15.742 c -0.854 0 -1.548 -0.694 -1.548 -1.548 V 56.934 h 61.613 v 28.519 C 75.807 86.306 75.112 87 74.258 87 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
	<path d="M 40.373 63.315 h -3.409 c -2.123 0 -3.85 1.727 -3.85 3.85 v 10.629 c 0 2.123 1.727 3.85 3.85 3.85 h 3.409 c 2.123 0 3.851 -1.727 3.851 -3.85 V 67.165 C 44.223 65.042 42.496 63.315 40.373 63.315 z M 41.223 77.794 c 0 0.469 -0.381 0.85 -0.851 0.85 h -3.409 c -0.469 0 -0.85 -0.381 -0.85 -0.85 V 67.165 c 0 -0.469 0.381 -0.85 0.85 -0.85 h 3.409 c 0.469 0 0.851 0.381 0.851 0.85 V 77.794 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
	<path d="M 25.479 63.315 H 20.5 c -0.829 0 -1.5 0.672 -1.5 1.5 v 15.328 c 0 0.828 0.671 1.5 1.5 1.5 h 4.979 c 2.553 0 4.63 -2.077 4.63 -4.63 v -9.068 C 30.109 65.393 28.032 63.315 25.479 63.315 z M 27.109 77.014 c 0 0.898 -0.731 1.63 -1.63 1.63 H 22 V 66.315 h 3.479 c 0.899 0 1.63 0.731 1.63 1.63 V 77.014 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
	<path d="M 51.265 66.315 h 4.567 c 0.828 0 1.5 -0.672 1.5 -1.5 s -0.672 -1.5 -1.5 -1.5 h -4.567 c -2.271 0 -4.119 1.848 -4.119 4.118 v 10.092 c 0 2.271 1.848 4.118 4.119 4.118 h 4.567 c 0.828 0 1.5 -0.672 1.5 -1.5 s -0.672 -1.5 -1.5 -1.5 h -4.567 c -0.617 0 -1.119 -0.502 -1.119 -1.118 V 67.434 C 50.146 66.817 50.647 66.315 51.265 66.315 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
	<path d="M 70.201 63.489 c -0.729 -0.385 -1.638 -0.107 -2.027 0.625 l -2.729 5.157 l -2.729 -5.157 c -0.388 -0.732 -1.294 -1.012 -2.027 -0.625 c -0.732 0.388 -1.012 1.295 -0.625 2.027 l 3.684 6.963 l -3.684 6.963 c -0.387 0.732 -0.107 1.64 0.625 2.027 c 0.224 0.118 0.463 0.174 0.7 0.174 c 0.538 0 1.058 -0.29 1.327 -0.799 l 2.729 -5.157 l 2.729 5.157 c 0.27 0.509 0.789 0.799 1.327 0.799 c 0.236 0 0.477 -0.056 0.7 -0.174 c 0.732 -0.388 1.012 -1.295 0.625 -2.027 l -3.684 -6.963 l 3.684 -6.963 C 71.213 64.784 70.934 63.877 70.201 63.489 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
</g>`,
    default: `<svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
 <path d="M14 2.26953V6.40007C14 6.96012 14 7.24015 14.109 7.45406C14.2049 7.64222 14.3578 7.7952 14.546 7.89108C14.7599 8.00007 15.0399 8.00007 15.6 8.00007H19.7305M9.84998 12.0022C10.0262 11.5014 10.3739 11.079 10.8317 10.81C11.2895 10.5409 11.8277 10.4426 12.351 10.5324C12.8743 10.6221 13.349 10.8942 13.6909 11.3004C14.0329 11.7066 14.22 12.2207 14.2192 12.7517C14.2192 14.2506 11.9709 15 11.9709 15M12 18H12.01M14 2H8.8C7.11984 2 6.27976 2 5.63803 2.32698C5.07354 2.6146 4.6146 3.07354 4.32698 3.63803C4 4.27976 4 5.11984 4 6.8V17.2C4 18.8802 4 19.7202 4.32698 20.362C4.6146 20.9265 5.07354 21.3854 5.63803 21.673C6.27976 22 7.11984 22 8.8 22H15.2C16.8802 22 17.7202 22 18.362 21.673C18.9265 21.3854 19.3854 20.9265 19.673 20.362C20 19.7202 20 18.8802 20 17.2V8L14 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
 </svg>`,
  };

  const renderRawSvg = (svgString: string, color?: string) => (
    <div 
      style={{ display: "inline-flex", width: size, height: size, alignItems: "center", justifyContent: "center", color }}
      dangerouslySetInnerHTML={{ __html: svgString }} 
    />
  );

  const fileIcons: Record<string, ReactElement> = {
    jpg: renderIcon(FileImage, "#3b82f6"),
    jpeg: renderIcon(FileImage, "#3b82f6"),
    png: renderIcon(FileImage, "#3b82f6"),
    mp4: renderIcon(FileVideo, "#a855f7"),
    webm: renderIcon(FileVideo, "#a855f7"),
    mp3: renderIcon(FileAudio, "#ec4899"),
    m4a: renderIcon(FileAudio, "#ec4899"),
    zip: renderIcon(FileArchive, "#f59e0b"),
    ppt: renderIcon(FilePieChart, "#f97316"),
    pptx: renderIcon(FilePieChart, "#f97316"),
    xls: renderIcon(FileSpreadsheet, "#10b981"),
    xlsx: renderIcon(FileSpreadsheet, "#10b981"),
    exe: renderIcon(File, "#6b7280"),
    html: renderIcon(FileCode, "#f97316"),
    css: renderIcon(FileCode, "#3b82f6"),
    js: renderIcon(FileCode, "#eab308"),
    php: renderIcon(FileCode, "#818cf8"),
    py: renderIcon(FileCode, "#3b82f6"),
    java: renderIcon(FileCode, "#ef4444"),
    cpp: renderIcon(FileCode, "#3b82f6"),
    c: renderIcon(FileCode, "#3b82f6"),
    ts: renderIcon(FileCode, "#3b82f6"),
    jsx: renderIcon(FileCode, "#61dafb"),
    tsx: renderIcon(FileCode, "#61dafb"),
    json: renderIcon(FileCode, "#f59e0b"),
    xml: renderIcon(FileCode, "#f59e0b"),
    sql: renderIcon(FileCode, "#3b82f6"),
    csv: renderIcon(FileSpreadsheet, "#10b981"),
    svg: renderIcon(FileCode, "#f59e0b"),
    txt: renderRawSvg(svgs.textFile),
    pdf: renderRawSvg(svgs.pdfFile),
    md: renderRawSvg(svgs.mdFile, "#6155b4"),
    doc: renderRawSvg(svgs.docFile),
    docx: renderRawSvg(svgs.docxFile),
    default: renderRawSvg(svgs.default, "#6155b4"),
  };

  return new Proxy(fileIcons, {
    get: (target, prop: string) => {
      return target[prop] || target.default;
    }
  });
};
