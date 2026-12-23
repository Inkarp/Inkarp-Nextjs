import { DEXTER_PUPPET } from "@/data/dexter";

const ART = 1254;
const share = (value) => `${((value / ART) * 100).toFixed(2)}%`;

/** The plain picture, with his festival hat, for browsers that can't draw the moving one. */
export default function StillDexter({ className, hat }) {
  return (
    <span aria-hidden="true" className={className}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" src={DEXTER_PUPPET} style={{ display: "block", width: "100%" }} />
      {hat ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          alt=""
          src={hat.src}
          style={{ position: "absolute", left: share(hat.box[0]), top: share(hat.box[1]), width: share(hat.box[2]), maxWidth: "none" }}
        />
      ) : null}
    </span>
  );
}
