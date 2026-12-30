import { ImageResponse } from "next/og";

import { PROMPTS_TITLE, promptCount } from "@/lib/prompts";
import { site } from "@/lib/site";

export const alt = `${promptCount} ${PROMPTS_TITLE.toLowerCase()}`;
export const size = { height: 630, width: 1200 };
export const contentType = "image/png";

/* Same poster as the root image, with the page's name in it. */
const Image = () =>
  new ImageResponse(
    <div
      style={{
        background: "#000",
        color: "#fff",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        justifyContent: "space-between",
        padding: 80,
        width: "100%",
      }}
    >
      <div style={{ color: "#a1a1aa", fontSize: 36 }}>{site.name}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ fontSize: 100, letterSpacing: -4, lineHeight: 1.05 }}>
          {alt}
        </div>
        <div style={{ color: "#a1a1aa", fontSize: 40 }}>
          Speed, security, data, production. Free to copy.
        </div>
      </div>
    </div>,
    size
  );

export default Image;
