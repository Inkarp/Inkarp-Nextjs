import { CURTAIN_TOP_SCRIPT } from "./curtainStage";

/**
 * Wraps the homepage campaign strip (`children`, HomeCampaignSlider with
 * `curtain`), which opens stretched from its top edge to the bottom of the
 * screen and then shrinks into the normal strip (StripCurtain). The inline
 * script measures that top edge before first paint.
 */
export default function HomeCurtainStage({ children }) {
  return (
    <div data-curtain-stage="">
      {/* First, so it measures the strip's top edge before the strip paints. */}
      <script dangerouslySetInnerHTML={{ __html: CURTAIN_TOP_SCRIPT }} />
      {children}
    </div>
  );
}
