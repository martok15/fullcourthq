"use client";

import { Expand } from "lucide-react";
import { useRef, useState } from "react";
import { ProductScreenshot, ScreenshotDialog, type ProductScreen } from "@/components/marketing/product-screenshot";

const views: ProductScreen[] = [
  {
    label: "Coach",
    src: "/product/lakeview/coach-home.jpg",
    alt: "Lakeview Hawks coach home before the 10 AM game against Storm on Court 2. Nine players are coming and one still needs to reply.",
    kind: "mobile",
  },
  {
    label: "Parent",
    src: "/product/lakeview/parent-home.jpg",
    alt: "Lakeview Hawks parent home showing Ava’s confirmed 10 AM game against Storm, directions and the rest of Ava and Eli’s weekend schedule.",
    kind: "mobile",
  },
];

export function ClubPreview() {
  const [role, setRole] = useState(views[0].label);

  return (
    <figure className="preview">
      <div className="preview__roles" role="group" aria-label="Demo team view">
        {views.map((view) => (
          <button
            key={view.label}
            type="button"
            aria-pressed={role === view.label}
            onClick={() => setRole(view.label)}
          >
            {view.label} view
          </button>
        ))}
      </div>
      <div className="preview__phones">
        {views.map((view) => (
          <TeamScreen
            key={view.label}
            screen={view}
            selected={role === view.label}
            onSelect={() => setRole(view.label)}
          />
        ))}
      </div>
      <figcaption>
        <strong>Lakeview Hawks</strong>
        <span>Demo club</span>
      </figcaption>
    </figure>
  );
}

type TeamScreenProps = { screen: ProductScreen; selected: boolean; onSelect: () => void };

function TeamScreen({ screen, selected, onSelect }: TeamScreenProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <div className="preview__phone" data-selected={selected}>
      <button
        type="button"
        aria-label={`Enlarge demo screenshot, ${screen.label} view`}
        aria-haspopup="dialog"
        onClick={() => {
          onSelect();
          dialog.current?.showModal();
        }}
      >
        <span className="preview__frame">
          <ProductScreenshot screen={screen} eager />
        </span>
        <span className="preview__zoom">
          <span>{screen.label} view</span>
          <span>Enlarge demo screenshot</span>
          <Expand size={14} aria-hidden="true" />
        </span>
      </button>
      <ScreenshotDialog ref={dialog} screen={screen} eager />
    </div>
  );
}
