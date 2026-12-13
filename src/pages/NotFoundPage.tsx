import { Link } from "react-router-dom";
import { solidControlClass } from "../components/ui/controls.ts";

export function NotFoundPage({
  title = "This page has left the edit.",
  body = "The address does not match anything currently in the house.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col justify-center px-5 py-20">
      <p className="text-[0.68rem] uppercase tracking-[0.2em] text-mute">Orris</p>
      <h1 className="mt-4 font-serif text-5xl leading-none">{title}</h1>
      <p className="mt-5 text-base leading-relaxed text-mute">{body}</p>
      <Link to="/" className={`${solidControlClass} mt-8 self-start`}>
        Return home
      </Link>
    </div>
  );
}
