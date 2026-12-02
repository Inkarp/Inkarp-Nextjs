// Design options for the diary QR page (/follow), for the manager to compare.
// Outside the (site) group: no header, footer or chat widgets. Not indexed.
export const metadata = {
  title: "Inkarp diary QR page: design options",
  robots: { index: false, follow: false },
};

export default function FollowPreviewLayout({ children }) {
  return children;
}
