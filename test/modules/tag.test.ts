/* eslint-disable max-lines-per-function */
/* eslint-disable @typescript-eslint/ban-ts-ignore */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/camelcase */
import { Tag } from "../../src/modules/tag/tag.service";
import axios from "axios";

jest.mock("axios");

const mockedAxios = axios as jest.Mocked<typeof axios>;

describe("Tag tests", () => {
  const mockApiKey = "SOME_NICE_API_KEY";
  let tagService: Tag;

  describe("With an API key", () => {
    beforeEach(() => (tagService = new Tag(mockApiKey)));

    describe("Constructor tests", () => {
      it("Should set API_KEY", () => {
        expect((tagService as any).API_KEY).toEqual(mockApiKey);
      });
    });

    describe("Methods tests", () => {
      describe("Params tests", () => {
        let expectedParams: URLSearchParams;

        beforeEach(() => {
          expectedParams = new URLSearchParams([
            ["format", "json"],
            ["api_key", mockApiKey],
          ]);

          mockedAxios.get.mockImplementationOnce(() =>
            Promise.resolve({ data: {} }),
          );
        });

        it("Should call getInformation with the right params", async () => {
          await tagService.getInfo({ tag: "disco", lang: "pt" });

          expect(mockedAxios.get).toHaveBeenLastCalledWith("/2.0", {
            params: new URLSearchParams([
              ["tag", "disco"],
              ["lang", "pt"],
              ["method", "tag.getInfo"],
              ...expectedParams,
            ]),
          });
        });

        it("Should call getSimilar with the right params", async () => {
          await tagService.getSimilar({ tag: "disco" });

          expect(mockedAxios.get).toHaveBeenLastCalledWith("/2.0", {
            params: new URLSearchParams([
              ["tag", "disco"],
              ["method", "tag.getSimilar"],
              ...expectedParams,
            ]),
          });
        });

        it("Should call getTopAlbums with the right params", async () => {
          await tagService.getTopAlbums({ tag: "disco", limit: "5", page: 1 });

          expect(mockedAxios.get).toHaveBeenLastCalledWith("/2.0", {
            params: new URLSearchParams([
              ["tag", "disco"],
              ["limit", "5"],
              ["page", "1"],
              ["method", "tag.getTopAlbums"],
              ...expectedParams,
            ]),
          });
        });

        it("Should call getTopArtists with the right params", async () => {
          await tagService.getTopArtists({ tag: "disco", limit: "5", page: 1 });

          expect(mockedAxios.get).toHaveBeenLastCalledWith("/2.0", {
            params: new URLSearchParams([
              ["tag", "disco"],
              ["limit", "5"],
              ["page", "1"],
              ["method", "tag.getTopArtists"],
              ...expectedParams,
            ]),
          });
        });

        it("Should call getTopTags with the right params", async () => {
          await tagService.getTopTags();

          expect(mockedAxios.get).toHaveBeenLastCalledWith("/2.0", {
            params: new URLSearchParams([
              ["method", "tag.getTopTags"],
              ...expectedParams,
            ]),
          });
        });

        it("Should call getTopTracks with the right params", async () => {
          await tagService.getTopTracks({ tag: "disco", limit: "5", page: 1 });

          expect(mockedAxios.get).toHaveBeenLastCalledWith("/2.0", {
            params: new URLSearchParams([
              ["tag", "disco"],
              ["limit", "5"],
              ["page", "1"],
              ["method", "tag.getTopTracks"],
              ...expectedParams,
            ]),
          });
        });

        it("Should call getWeeklyChartList with the right params", async () => {
          await tagService.getWeeklyChartList({ tag: "disco" });

          expect(mockedAxios.get).toHaveBeenLastCalledWith("/2.0", {
            params: new URLSearchParams([
              ["tag", "disco"],
              ["method", "tag.getWeeklyChartList"],
              ...expectedParams,
            ]),
          });
        });
      });
    });
  });

  describe("Without an API key", () => {
    describe("Constructor tests", () => {
      it("Should throw an error", () => {
        // @ts-ignore
        expect(() => new Tag()).toThrowError(new Error("API key has not set"));
      });
    });
  });
});
