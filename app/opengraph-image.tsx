import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Aleks-Blitz — service auto în Drochia";
export const size = {
  width: 1200,
  height: 630
};
export const contentType = "image/png";

export default async function Image() {
  const logo = await fetch(new URL("../public/logo-site.png", import.meta.url)).then((res) =>
    res.arrayBuffer()
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background:
            "linear-gradient(135deg, #0B0B0B 0%, #151515 54%, #E11D2E 100%)",
          color: "white",
          fontFamily: "Arial"
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={logo as unknown as string} width={480} height={162} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 78, fontWeight: 900, maxWidth: 860 }}>
            Service auto în Drochia
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 28,
              color: "rgba(255,255,255,0.82)",
              maxWidth: 760
            }}
          >
            Diagnosticare și reparații auto. Garanție 6 luni
          </div>
        </div>
      </div>
    ),
    size
  );
}
