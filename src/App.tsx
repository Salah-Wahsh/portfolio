import { useCallback, useEffect, useMemo, useState } from "react";
import { Hero } from "./components/Hero";
import { Section } from "./components/Section";
import { FieldReports } from "./components/FieldReports";
import { Topology } from "./components/Topology";
import { Timeline } from "./components/Timeline";
import { Credentials } from "./components/Credentials";
import { CommandPalette } from "./components/CommandPalette";
import { buildCommands } from "./lib/commands";
import { RoleFitDrawer } from "./components/RoleFitDrawer";
import { SecurityDrawer } from "./components/SecurityDrawer";
import { homelab, profile, skills } from "./facts";

type Overlay = "palette" | "role-fit" | "security" | null;

export default function App() {
  const [overlay, setOverlay] = useState<Overlay>(null);
  // A closing <dialog> fires onClose after the next overlay is set, so only the named one may clear it.
  const close = useCallback((which: Overlay) => setOverlay((current) => (current === which ? null : current)), []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOverlay((current) => (current === "palette" ? null : "palette"));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const commands = useMemo(
    () =>
      buildCommands({
        openRoleFit: () => setOverlay("role-fit"),
        openSecurity: () => setOverlay("security"),
        goTo: (id) => document.getElementById(id)?.scrollIntoView({ block: "start" }),
      }),
    [],
  );

  return (
    <>
      <a
        href="#field-reports"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:border focus:border-ink focus:bg-card focus:px-3 focus:py-2 focus:font-mono focus:text-xs"
      >
        Skip to the field reports
      </a>

      <Hero onOpenPalette={() => setOverlay("palette")} onOpenRoleFit={() => setOverlay("role-fit")} />

      <main>
        <Section
          id="field-reports"
          index="01"
          title="Field reports"
          lede="Four pieces of work, each written as the state before and the state after. Every row names the source it comes from, and a chart appears only where a before figure exists."
        >
          <FieldReports />
        </Section>

        <Section
          id="infrastructure"
          index="02"
          title="Self-hosted infrastructure"
          lede={`A ${homelab.containerCount}-container Docker stack on one Linux host. Select a service to read its role and its routing relationship, or open the text equivalent.`}
        >
          <Topology />
        </Section>

        <Section
          id="experience"
          index="03"
          title="Experience"
          lede="Roles in order, with the specific claim behind each one rather than a duties list."
        >
          <Timeline />
        </Section>

        <Section id="credentials" index="04" title="Credentials" lede="Degree, contest, certifications and the leadership record, as issued.">
          <Credentials />
        </Section>

        <Section id="capabilities" index="05" title="Capabilities" lede="What the role-fit matcher reads a job description against.">
          <dl className="grid gap-px border border-rule bg-rule sm:grid-cols-2">
            {skills.map((group) => (
              <div key={group.group} className="bg-card p-4 last:col-span-full">
                <dt className="label">{group.group}</dt>
                <dd className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span key={item} className="border border-rule px-2 py-1 font-mono text-[0.6875rem] text-muted">
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Section>
      </main>

      <footer className="border-t border-rule">
        <div className="mx-auto flex max-w-dossier flex-col gap-4 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <p className="font-mono text-xs text-muted">
              {profile.name} / {profile.location}
            </p>
            <p className="mt-1 font-mono text-xs text-faint">
              Built with React, Vite and Tailwind. No analytics, no cookies, no third-party requests on load.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn" onClick={() => setOverlay("security")}>
              Inspect security posture
            </button>
            <button type="button" className="btn" onClick={() => setOverlay("palette")}>
              Commands
            </button>
          </div>
        </div>
      </footer>

      <CommandPalette open={overlay === "palette"} onClose={() => close("palette")} commands={commands} />
      <RoleFitDrawer open={overlay === "role-fit"} onClose={() => close("role-fit")} />
      <SecurityDrawer open={overlay === "security"} onClose={() => close("security")} />
    </>
  );
}
