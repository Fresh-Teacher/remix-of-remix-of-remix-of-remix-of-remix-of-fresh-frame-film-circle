import { describe, expect, it } from "vitest";
import { episodeUrl } from "@/lib/freshflix/luganda-series";

const show = {
  template: "https://x/S {n}.mp4",
  seasons: [{ season: 1, episodes: 30 }, { season: 6, episodes: 4, template: "https://x/S Season 6- Episode {n}.mp4" }],
};

describe("episodeUrl", () => {
  it("numbers episodes cumulatively across seasons without their own naming", () => {
    expect(episodeUrl(show, 0, 30)).toBe("https://x/S 30.mp4");
  });
  it("uses a season's own naming with the episode number inside that season", () => {
    expect(episodeUrl(show, 1, 2)).toBe("https://x/S Season 6- Episode 2.mp4");
  });
});
