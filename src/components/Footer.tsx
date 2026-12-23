import { useState } from "react";

/* The gag: a delete command that the page refuses, as Enforcer does. Nothing is deleted. */
export default function Footer() {
  const [tries, setTries] = useState(0);
  return (
    <footer className="wall foot">
      <button
        type="button"
        className="cursor-pointer border-2 border-white px-4 py-3 text-2xl leading-none font-bold link-invert"
        onClick={() => setTries(tries + 1)}
      >
        $ rm -rf /this-portfolio
      </button>
      <p role="status" className="mt-4 text-lg leading-snug">
        {tries === 0
          ? "Go on. Try it."
          : `DENY. Recursive delete is not allowed here. Tries in the record: ${tries}.`}
      </p>
    </footer>
  );
}
