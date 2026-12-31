import { useCallback, useEffect, useMemo, useState } from "react";
import { Hero } from "./components/Hero";
import { Section } from "./components/Section";
import { Work } from "./components/Work";
import { Teaching } from "./components/Teaching";
import { OpenSource } from "./components/OpenSource";
import { Topology } from "./components/Topology";
import { Timeline } from "./components/Timeline";
import { Credentials } from "./components/Credentials";
import { Contact } from "./components/Contact";
import { CommandPalette } from "./components/CommandPalette";
import { buildCommands } from "./lib/commands";
import { RoleFitDrawer } from "./components/RoleFitDrawer";
import { SecurityDrawer } from "./components/SecurityDrawer";
import { credentials, homelab, openSource, profile, skills, teaching, timeline, work } from "./facts";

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
    <div className="mx-auto flex max-w-sheet flex-col gap-3 p-3 sm:gap-4 sm:p-5">
      <a
        href="#work"
        className="sheet-white sr-only focus:not-sr-only focus:absolute focus:left-5 focus:top-5 focus:z-10 focus:border focus:border-edge focus:px-3 focus:py-2 focus:font-mono focus:text-xs"
      >
        Skip to the work
      </a>

      <Hero onOpenPalette={() => setOverlay("palette")} onOpenRoleFit={() => setOverlay("role-fit")} />

      <main className="flex flex-col gap-3 sm:gap-4">
        <Section
          id="work"
          title="Work"
          tone="blue"
          figure={`${work.length} places`}
          lede="Where I have shipped software for other people, and what I did there."
        >
          <Work />
        </Section>

        <Section
          id="teaching"
          title="Teaching"
          tone="white"
          figure={`${teaching.labs.length} published labs`}
          lede="I taught security the way I wish it had been taught to me: in a browser, against something that actually breaks."
        >
          <Teaching />
        </Section>

        <Section
          id="open-source"
          title="Open source"
          tone="blue"
          figure={`${openSource.length} tools`}
          lede="Each of these started as something broken on my own desk with no fix I could find, so I wrote one and put it out for free. Washed-out HDMI colour, headphones stuck at full volume, iPhone transfers that die halfway. Try the illustrations."
        >
          <OpenSource />
        </Section>

        <Section
          id="home-lab"
          title="Home lab"
          tone="white"
          figure={`${homelab.containerCount} containers`}
          lede="A Docker stack on one Linux host. Select a service to read what it does, or open the text equivalent of the drawing."
        >
          <Topology />
        </Section>

        <Section
          id="experience"
          title="Experience"
          tone="white"
          figure={`${timeline.length} roles`}
          lede="The short record, in order."
        >
          <Timeline />
        </Section>

        <Section
          id="credentials"
          title="Credentials"
          tone="blue"
          figure={`${credentials.length} entries`}
          lede="Degree, contest, certifications and the leadership record, as issued."
        >
          <Credentials />
        </Section>

        <Section
          id="capabilities"
          title="Capabilities"
          tone="white"
          figure={`${skills.length} groups`}
          lede="The stack I work in, and the security ground underneath it."
        >
          <dl className="grid gap-px border border-edge bg-edge sm:grid-cols-2">
            {skills.map((group) => (
              <div key={group.group} className="bg-sheet p-4 last:col-span-full">
                <dt className="font-display text-base font-semibold">{group.group}</dt>
                <dd className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span key={item} className="border border-edge px-2 py-1 font-mono text-[0.6875rem] text-dim">
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section
          id="contact"
          title="Let's talk"
          tone="blue"
          figure="Last sheet"
          lede="I'm open to remote roles, or relocation to Europe or the Gulf. Email is the fastest way to reach me."
        >
          <Contact />
        </Section>
      </main>

      <footer className="sheet-blue flex flex-col gap-4 border border-edge px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-mono text-xs text-fg">
            {profile.name} / {profile.location}
          </p>
          <p className="note mt-1">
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
      </footer>

      <CommandPalette open={overlay === "palette"} onClose={() => close("palette")} commands={commands} />
      <RoleFitDrawer open={overlay === "role-fit"} onClose={() => close("role-fit")} />
      <SecurityDrawer open={overlay === "security"} onClose={() => close("security")} />
    </div>
  );
}
