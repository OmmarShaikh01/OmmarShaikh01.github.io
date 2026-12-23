import { SOCIALS } from "../data/profile.ts";

/* mailto:name@host -> name@host, https://www.host/path/ -> host/path */
const address = (href: string) =>
  href.replace(/^(mailto:|https:\/\/(www\.)?)/, "").replace(/\/$/, "");

export default function Socials() {
  return (
    <ul className="border-t-2 border-black">
      {SOCIALS.map(({ href, label }) => (
        <li key={href} className="border-b-2 border-black">
          <a
            href={href}
            className="grid items-baseline gap-2 py-6 link-invert hover:pl-3 focus-visible:pl-3 md:grid-cols-12 md:gap-6"
          >
            <span className="text-4xl leading-none font-bold tracking-tight md:col-span-4 md:text-5xl">
              {label}
            </span>
            <span className="text-lg break-all md:col-span-8">{address(href)}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
