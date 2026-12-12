import { X } from "lucide-react";
import Image from "next/image";
import type { RefObject } from "react";

export type ProductScreen = {
  label: string;
  src: string;
  alt: string;
} & ({ kind: "mobile" } | { kind: "desktop"; height: number });

type ScreenshotProps = { screen: ProductScreen; eager?: boolean };

// Serve the original capture in both views so zooming reuses the same sharp image.
export function ProductScreenshot({ screen, eager = false }: ScreenshotProps) {
  const mobile = screen.kind === "mobile";
  return (
    <Image
      className={`product-screen product-screen--${screen.kind}`}
      src={screen.src}
      alt={screen.alt}
      width={mobile ? 780 : 1280}
      height={mobile ? 1688 : screen.height}
      loading={eager ? "eager" : "lazy"}
      unoptimized
    />
  );
}

export function ScreenshotDialog({ ref, screen, eager }: ScreenshotProps & { ref: RefObject<HTMLDialogElement | null> }) {
  return (
    <dialog
      className="screen-dialog"
      ref={ref}
      aria-label={`${screen.label} screenshot`}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="screen-dialog__head">
        <strong>{screen.label}</strong>
        {screen.kind === "desktop" && <span className="screen-dialog__pan">Scroll sideways</span>}
        <button type="button" aria-label="Close screenshot" onClick={() => ref.current?.close()}>
          <X size={22} aria-hidden="true" />
        </button>
      </div>
      <div className="screen-dialog__image" tabIndex={0}>
        <ProductScreenshot screen={screen} eager={eager} />
      </div>
    </dialog>
  );
}
