import { describe, expect, it } from "vitest";
import {
  FULL_RANGE,
  LIMITED_RANGE,
  MIN_ATTENUATION_DB,
  attenuationDb,
  clampPercent,
  copyText,
  headphoneLevel,
  signalRange,
  transferState,
  wrapIndex,
} from "./interactive";

describe("wrapIndex", () => {
  it("wraps past either end of the list", () => {
    expect(wrapIndex(3, 3)).toBe(0);
    expect(wrapIndex(-1, 3)).toBe(2);
    expect(wrapIndex(-4, 3)).toBe(2);
    expect(wrapIndex(7, 3)).toBe(1);
  });

  it("leaves an in-range index alone and survives an empty list", () => {
    expect(wrapIndex(1, 3)).toBe(1);
    expect(wrapIndex(2, 0)).toBe(0);
  });
});

describe("clampPercent", () => {
  it("clamps, rounds and rejects values that are not numbers", () => {
    expect(clampPercent(-20)).toBe(0);
    expect(clampPercent(142)).toBe(100);
    expect(clampPercent(33.6)).toBe(34);
    expect(clampPercent(Number.NaN)).toBe(0);
  });
});

describe("headphoneLevel", () => {
  it("stays at full level whatever the slider says until the fix is on", () => {
    for (const slider of [0, 25, 60, 100]) expect(headphoneLevel(slider, false)).toBe(100);
  });

  it("follows the slider once the fix is on", () => {
    expect(headphoneLevel(0, true)).toBe(0);
    expect(headphoneLevel(40, true)).toBe(40);
    expect(headphoneLevel(100, true)).toBe(100);
  });

  it("never reports a level outside the bar it draws", () => {
    for (const slider of [-50, 0, 50, 100, 500]) {
      const level = headphoneLevel(slider, true);
      expect(level).toBeGreaterThanOrEqual(0);
      expect(level).toBeLessThanOrEqual(100);
    }
  });
});

describe("attenuationDb", () => {
  it("applies nothing while the fix is off", () => {
    expect(attenuationDb(10, false)).toBe(0);
  });

  it("runs the full curve from silence to unity once the fix is on", () => {
    expect(attenuationDb(0, true)).toBe(MIN_ATTENUATION_DB);
    expect(attenuationDb(50, true)).toBe(-25);
    expect(attenuationDb(100, true)).toBe(0);
  });

  it("rises monotonically with the slider", () => {
    let previous = MIN_ATTENUATION_DB - 1;
    for (let slider = 0; slider <= 100; slider += 5) {
      const db = attenuationDb(slider, true);
      expect(db).toBeGreaterThanOrEqual(previous);
      previous = db;
    }
  });
});

describe("signalRange", () => {
  it("reports the clipped range before the fix and the full range after it", () => {
    expect(signalRange(false)).toEqual(LIMITED_RANGE);
    expect(signalRange(true)).toEqual(FULL_RANGE);
  });
});

describe("transferState", () => {
  it("holds nothing on disk before the first step", () => {
    expect(transferState(0, false)).toMatchObject({ partPercent: 0, committed: false });
  });

  it("grows the temporary file, then commits in one step", () => {
    expect(transferState(1, false).partPercent).toBe(55);
    expect(transferState(2, false)).toMatchObject({ partPercent: 100, committed: false });
    expect(transferState(3, false)).toMatchObject({ partPercent: 0, committed: true });
  });

  it("leaves nothing behind when the cable is pulled mid-transfer", () => {
    for (const step of [1, 2]) {
      const state = transferState(step, true);
      expect(state.partPercent).toBe(0);
      expect(state.committed).toBe(false);
      expect(state.note).toContain("no half-written file");
    }
  });

  it("cannot undo a transfer that already committed", () => {
    expect(transferState(3, true).committed).toBe(true);
  });

  it("clamps a step outside the sequence", () => {
    expect(transferState(-4, false)).toEqual(transferState(0, false));
    expect(transferState(9, false)).toEqual(transferState(3, false));
  });
});

describe("copyText", () => {
  it("reports success when the clipboard accepts the text", async () => {
    const writes: string[] = [];
    await expect(copyText("a@b.c", { writeText: async (text) => void writes.push(text) })).resolves.toBe(true);
    expect(writes).toEqual(["a@b.c"]);
  });

  it("reports failure when the clipboard rejects or is unavailable", async () => {
    await expect(copyText("a@b.c", { writeText: () => Promise.reject(new Error("denied")) })).resolves.toBe(false);
    await expect(copyText("a@b.c", undefined as unknown as Pick<Clipboard, "writeText">)).resolves.toBe(false);
  });
});
