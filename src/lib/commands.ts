import { cvs, profile } from "../facts";

export type Command = { id: string; label: string; group: string; hint?: string; run: () => void };

const base = import.meta.env.BASE_URL;

const downloadCv = (file: string): void => {
  const link = document.createElement("a");
  link.href = `${base}cv/${file}`;
  link.download = file;
  link.click();
};

export const buildCommands = (actions: {
  openRoleFit: () => void;
  openSecurity: () => void;
  goTo: (id: string) => void;
}): Command[] => [
  { id: "role-fit", label: "Open the role-fit and mission brief", group: "Actions", hint: "Drawer", run: actions.openRoleFit },
  { id: "security", label: "Inspect security posture", group: "Actions", hint: "Drawer", run: actions.openSecurity },
  { id: "go-work", label: "Go to the work", group: "Navigate", run: () => actions.goTo("work") },
  { id: "go-teaching", label: "Go to teaching", group: "Navigate", run: () => actions.goTo("teaching") },
  { id: "go-open-source", label: "Go to the open-source tools", group: "Navigate", run: () => actions.goTo("open-source") },
  { id: "go-homelab", label: "Go to the home lab", group: "Navigate", run: () => actions.goTo("home-lab") },
  { id: "go-experience", label: "Go to the experience timeline", group: "Navigate", run: () => actions.goTo("experience") },
  { id: "go-credentials", label: "Go to credentials", group: "Navigate", run: () => actions.goTo("credentials") },
  { id: "go-contact", label: "Go to contact", group: "Navigate", run: () => actions.goTo("contact") },
  ...cvs.map((cv) => ({
    id: `cv-${cv.id}`,
    label: `Download the ${cv.label}`,
    group: "Documents",
    hint: "PDF",
    run: () => downloadCv(cv.file),
  })),
  {
    id: "github",
    label: "Open GitHub profile",
    group: "Links",
    hint: "External",
    run: () => window.open(profile.links.github, "_blank", "noopener,noreferrer"),
  },
  {
    id: "linkedin",
    label: "Open LinkedIn profile",
    group: "Links",
    hint: "External",
    run: () => window.open(profile.links.linkedin, "_blank", "noopener,noreferrer"),
  },
  {
    id: "eh-lab",
    label: "Open the live EH-AAST lab portal",
    group: "Links",
    hint: "External",
    run: () => window.open(profile.links.ehLab, "_blank", "noopener,noreferrer"),
  },
  {
    id: "email",
    label: `Email ${profile.links.email}`,
    group: "Links",
    run: () => window.location.assign(`mailto:${profile.links.email}`),
  },
];
