export const wrapIndex = (index: number, length: number): number =>
  length <= 0 ? 0 : ((index % length) + length) % length;

export const clampPercent = (value: number): number =>
  Number.isFinite(value) ? Math.min(Math.max(Math.round(value), 0), 100) : 0;

/** The headphones ignore USB volume commands, so without the fix they play everything at full level. */
export const headphoneLevel = (slider: number, fixEnabled: boolean): number =>
  fixEnabled ? clampPercent(slider) : 100;

export const MIN_ATTENUATION_DB = -50;

export const attenuationDb = (slider: number, fixEnabled: boolean): number => {
  if (!fixEnabled) return 0;
  const db = Math.round(MIN_ATTENUATION_DB * (1 - clampPercent(slider) / 100) * 10) / 10;
  return db === 0 ? 0 : db;
};

export const LIMITED_RANGE: readonly [number, number] = [16, 235];
export const FULL_RANGE: readonly [number, number] = [0, 255];

export const signalRange = (fixEnabled: boolean): readonly [number, number] =>
  fixEnabled ? FULL_RANGE : LIMITED_RANGE;

export const TRANSFER_STEPS = [
  "Streaming into a temporary file",
  "Flushed, size checked and hashed",
  "Committed with an atomic rename",
] as const;

export type TransferState = { partPercent: number; committed: boolean; note: string };

export const transferState = (step: number, unplugged: boolean): TransferState => {
  const stage = Math.min(Math.max(Math.round(step), 0), TRANSFER_STEPS.length);
  if (unplugged && stage < TRANSFER_STEPS.length) {
    return {
      partPercent: 0,
      committed: false,
      note: "Cable pulled. The temporary file goes, and the destination still holds no half-written file.",
    };
  }
  return {
    partPercent: [0, 55, 100, 0][stage] ?? 0,
    committed: stage === TRANSFER_STEPS.length,
    note:
      stage === 0
        ? "Nothing copied yet."
        : stage === TRANSFER_STEPS.length
          ? "The file appears at its final name, whole, in one step."
          : TRANSFER_STEPS[stage - 1] ?? "",
  };
};

export const copyText = async (
  text: string,
  clipboard: Pick<Clipboard, "writeText"> = navigator.clipboard,
): Promise<boolean> => {
  try {
    await clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
};
