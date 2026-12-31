import { credentials } from "../facts";

export function Credentials() {
  return (
    <ul className="grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-3">
      {credentials.map((item) => (
        <li key={item.label} className="flex flex-col justify-between gap-3 bg-card p-4 last:col-span-full">
          <p className="text-sm font-medium leading-snug">{item.label}</p>
          <div>
            <p className="text-sm text-muted">{item.detail}</p>
            <p className="label mt-2">{item.year}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
