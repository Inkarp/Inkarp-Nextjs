import ConnectOneScreen from "@/components/connect/ConnectOneScreen";
import PlayWhenVisible from "@/components/connect/PlayWhenVisible";
import { FOLLOW_THEMES } from "@/components/connect/themes";

export const metadata = { title: "Inkarp channels: themes of the /follow design" };

// The /follow design in every theme, one full screen each. Scroll (it snaps)
// from theme to theme; each plays its opening as it arrives.
export default function FollowThemesPage() {
  const total = FOLLOW_THEMES.length;

  return (
    <div className="h-svh snap-y snap-mandatory overflow-y-auto" data-scroll-skip>
      <h1 className="sr-only">Inkarp channels page: {total} themes</h1>
      {FOLLOW_THEMES.map((theme, i) => (
        <PlayWhenVisible className="snap-start" id={`theme-${theme.key}`} key={theme.key}>
          <ConnectOneScreen
            as="section"
            label={`Theme ${i + 1} of ${total} · ${theme.name}${i < total - 1 ? " · scroll ↓" : ""}`}
            theme={theme.key}
          />
        </PlayWhenVisible>
      ))}
    </div>
  );
}
