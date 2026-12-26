"use client";

import { Fragment, useState, type ReactNode } from "react";

export default function ReplayIllustration({
  children,
}: {
  children: ReactNode;
}) {
  const [play, setPlay] = useState(0);

  return (
    <div className="relative">
      <Fragment key={play}>{children}</Fragment>
      <button
        type="button"
        aria-label="Replay illustration"
        title="Replay illustration"
        onClick={() => setPlay((count) => count + 1)}
        className="absolute inset-0 cursor-pointer rounded-lg motion-reduce:hidden"
      />
    </div>
  );
}
