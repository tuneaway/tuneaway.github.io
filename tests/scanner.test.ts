/* Scanner (demande de Tao, 26/12) : l'iPhone ne redemande pas la caméra entre deux scans */
import {describe, it, expect, vi, beforeEach, afterEach} from "vitest";
class Track { readyState = "live"; stop = vi.fn(() => { this.readyState = "ended"; }); }
let asked = 0, tracks: Track[] = [];
beforeEach(() => { vi.resetModules(); vi.useFakeTimers(); asked = 0; tracks = [];
  Object.defineProperty(navigator, "mediaDevices", {configurable: true, value: {getUserMedia: async () => { asked++; const t = new Track(); tracks.push(t); return {getTracks: () => [t]}; }}}); });
afterEach(() => { vi.useRealTimers(); Object.defineProperty(document, "hidden", {configurable: true, get: () => false}); });
const video = () => ({setAttribute() {}, play: async () => {}, srcObject: null, videoWidth: 0, videoHeight: 0, muted: false}) as unknown as HTMLVideoElement;
const scan = async (S: typeof import("../src/features/shop/scanner")) => S.startCamera(video(), () => {}, () => {});
describe("caméra du Scanner", () => {
  it("trois scans d'affilée : l'autorisation n'est demandée qu'une fois", async () => {
    const S = await import("../src/features/shop/scanner"); for (let k = 0; k < 3; k++) (await scan(S)).stop();
    expect(asked).toBe(1); expect(tracks[0].stop).not.toHaveBeenCalled();
  });
  it("elle s'éteint vraiment : en quittant le Scanner, au bout de 2 minutes sans scan, ou quand l'app passe derrière", async () => {
    const S = await import("../src/features/shop/scanner");
    (await scan(S)).stop(); S.releaseCamera(); expect(tracks[0].readyState).toBe("ended");
    (await scan(S)).stop(); vi.advanceTimersByTime(S.CAM_IDLE_MS); expect(tracks[1].readyState).toBe("ended");
    await scan(S); Object.defineProperty(document, "hidden", {configurable: true, get: () => true}); document.dispatchEvent(new Event("visibilitychange")); expect(tracks[2].readyState).toBe("ended");
    expect(asked).toBe(3);
  });
});
