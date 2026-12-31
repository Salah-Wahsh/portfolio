export const POSTURE_TOKEN = "fWtyb3d0ZW5fZWh0X3Rvbl9lcnV0c29wX2VodF9kYWVye2dhbGY="; // gitleaks:allow

export const CTF_HINT =
  "Security reviewers: every control on this page is written up in the Inspect security posture drawer. " +
  "There is also a flag, sitting in this bundle under the name POSTURE_TOKEN, encoded twice and worth nothing. " +
  "It is not a secret, and nothing here is an invitation to test anyone else's systems.";

export function printCtfHint(target: Pick<Console, "info"> = console): void {
  target.info(CTF_HINT);
}
