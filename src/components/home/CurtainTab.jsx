import { LuChevronDown } from "react-icons/lu";
import curtain from "./Curtain.module.css";

/** The candy-cane pull tab: on the curtain's hem and, as a button, under the strip. */
export default function CurtainTab() {
  return (
    <span className={curtain.tab}>
      <span className={curtain.knob}>
        <LuChevronDown aria-hidden="true" />
      </span>
    </span>
  );
}
