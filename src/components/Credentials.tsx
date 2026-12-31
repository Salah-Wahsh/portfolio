import { credentials } from "../facts";

export function Credentials() {
  return (
    <ul className="grid gap-px border border-edge bg-edge sm:grid-cols-2 lg:grid-cols-3">
      {credentials.map((item) => (
        <li key={item.label} className="flex flex-col justify-between gap-3 bg-sheet p-4 last:col-span-full">
          <p className="font-display text-base font-semibold leading-snug">{item.label}</p>
          <div>
            <p className="text-sm text-dim">{item.detail}</p>
            <p className="field mt-2">{item.year}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
