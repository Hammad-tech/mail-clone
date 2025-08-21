import React, { useMemo } from "react";

/**
 * Renders HTML securely inside an iframe so the page styles do not leak in.
 * If you already trust the HTML, this is safe enough for an internal tool.
 */
export const EmailPreview: React.FC<{ html: string; height?: number }> = ({
  html,
  height = 1400,
}) => {
  const srcDoc = useMemo(() => html, [html]);
  return (
    <div className="rounded-lg border border-gray-200 overflow-hidden bg-[#0b0b0b]">
      <iframe
        title="email-preview"
        srcDoc={srcDoc}
        sandbox="allow-same-origin allow-popups allow-top-navigation-by-user-activation allow-forms allow-scripts"
        className="w-full"
        style={{ height }}
      />
    </div>
  );
};