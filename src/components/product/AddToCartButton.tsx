import { solidControlClass } from "../ui/controls.ts";
import { cx } from "../../lib/cx.ts";

export function AddToCartButton({
  label,
  enabled,
  onAdd,
}: {
  label: string;
  enabled: boolean;
  onAdd: () => void;
}) {
  return (
    <button type="button" className={cx(solidControlClass, "w-full")} disabled={!enabled} onClick={onAdd}>
      {label}
    </button>
  );
}
