import { ImageViewerTrigger } from "@/components/ImageViewer";

export default function ClinicalReferenceFigure({ src, title, alt, width, height }: {
  src: string; title: string; alt: string; width: number; height: number;
}) {
  return (
    <figure className="min-w-0 overflow-hidden rounded-lg border border-border bg-white">
      <ImageViewerTrigger src={src} alt={alt} title={title}>
        <button type="button" aria-label={`Enlarge ${title}`} className="block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-ring">
          <img src={src} alt={alt} title={title} data-title={title} width={width} height={height} loading="lazy" className="h-auto w-full bg-white" />
        </button>
      </ImageViewerTrigger>
      <figcaption className="border-t border-border bg-background p-3 text-sm font-medium text-foreground">{title}</figcaption>
    </figure>
  );
}