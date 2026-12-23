import type { Ref } from "react";

// A field people never see. Spam bots fill in every input, so a form that comes
// back with a value here is not sent.
export default function Honeypot({ ref }: { ref: Ref<HTMLInputElement> }) {
  return (
    <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
      <input ref={ref} type="text" name="hp_field" tabIndex={-1} autoComplete="off" defaultValue="" />
    </div>
  );
}
