// The previous static sample list bypassed product availability.
// Share the live catalog so both ordering entry points stay in sync.
import MenuPage from "../menu/page";

export const dynamic = "force-dynamic";

export default function OrderPage(props: Parameters<typeof MenuPage>[0]) {
  return <MenuPage {...props} />;
}
