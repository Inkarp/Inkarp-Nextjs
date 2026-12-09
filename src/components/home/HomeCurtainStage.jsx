import curtain from "./Curtain.module.css";
import { CURTAIN_TOP_SCRIPT } from "./curtainStage";
import HomeCurtainPull from "./HomeCurtainPull";
import LabIntro from "./LabIntro";

/**
 * The homepage campaign strip (`children`) with its theatre curtain: the
 * opening animation plays on a curtain hanging from the strip down to the
 * bottom of the screen (the header stays in view) and then rises into the
 * strip; the candy-cane tab under the strip pulls it back down. `theme` is
 * the running festival's opening animation ("christmas"), if any.
 */
export default function HomeCurtainStage({ theme, children }) {
  return (
    <div className={curtain.stage} data-curtain-stage="">
      {/* First, so it measures the strip's top edge before the curtain paints. */}
      <script dangerouslySetInnerHTML={{ __html: CURTAIN_TOP_SCRIPT }} />
      {children}
      {/* Straight after the strip: the tab hangs from its bottom edge. */}
      <HomeCurtainPull theme={theme} />
      <LabIntro exit="curtain" theme={theme} />
    </div>
  );
}
