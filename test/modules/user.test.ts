/* eslint-disable max-lines-per-function */
/* eslint-disable @typescript-eslint/ban-ts-ignore */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/camelcase */
import { User } from "../../src/modules/user/user.service";
import axios from "axios";

jest.mock("axios");

const mockedAxios = axios as jest.Mocked<typeof axios>;

describe("User tests", () => {
  const mockApiKey = "SOME_NICE_API_KEY";
  let userService: User;

  describe("With an API key", () => {
    beforeEach(() => (userService = new User(mockApiKey)));

    describe("Constructor tests", () => {
      it("Should set API_KEY", () => {
        expect((userService as any).API_KEY).toEqual(mockApiKey);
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

        it("Should call getFriends with the right params", async () => {
          await userService.getFriends({
            user: "castilh0s",
            limit: 5,
            page: 1,
            recenttracks: false,
          });

          expect(mockedAxios.get).toHaveBeenLastCalledWith("/2.0", {
            params: new URLSearchParams([
              ["user", "castilh0s"],
              ["limit", "5"],
              ["page", "1"],
              ["recenttracks", "false"],
              ["method", "user.getFriends"],
              ...expectedParams,
            ]),
          });
        });

        it("Should call getInfo with the right params", async () => {
          await userService.getInfo({ user: "castilh0s" });

          expect(mockedAxios.get).toHaveBeenLastCalledWith("/2.0", {
            params: new URLSearchParams([
              ["user", "castilh0s"],
              ["method", "user.getInfo"],
              ...expectedParams,
            ]),
          });
        });

        it("Should call getLovedTracks with the right params", async () => {
          await userService.getLovedTracks({
            user: "castilh0s",
            limit: 5,
            page: 1,
          });

          expect(mockedAxios.get).toHaveBeenLastCalledWith("/2.0", {
            params: new URLSearchParams([
              ["user", "castilh0s"],
              ["limit", "5"],
              ["page", "1"],
              ["method", "user.getLovedTracks"],
              ...expectedParams,
            ]),
          });
        });

        it("Should call getPersonalTags with the right params", async () => {
          await userService.getPersonalTags({
            user: "castilh0s",
            tag: "disco",
            taggingtype: "album",
            limit: 5,
            page: 1,
          });

          expect(mockedAxios.get).toHaveBeenLastCalledWith("/2.0", {
            params: new URLSearchParams([
              ["user", "castilh0s"],
              ["tag", "disco"],
              ["taggingtype", "album"],
              ["limit", "5"],
              ["page", "1"],
              ["method", "user.getPersonalTags"],
              ...expectedParams,
            ]),
          });
        });

        it("Should call getRecentTracks with the right params", async () => {
          await userService.getRecentTracks({
            user: "castilh0s",
            from: Math.floor(
              new Date("Wed, 01 Jan 2020 00:00:00 GMT").getTime() / 1000,
            ),
            to: Math.floor(
              new Date("Thu, 31 Dec 2020 00:00:00 GMT").getTime() / 1000,
            ),
            extended: 1,
            limit: 5,
            page: 1,
          });

          expect(mockedAxios.get).toHaveBeenLastCalledWith("/2.0", {
            params: new URLSearchParams([
              ["user", "castilh0s"],
              ["from", "1577836800"],
              ["to", "1609372800"],
              ["extended", "1"],
              ["limit", "5"],
              ["page", "1"],
              ["method", "user.getRecentTracks"],
              ...expectedParams,
            ]),
          });
        });

        it("Should call getTopAlbums with the right params", async () => {
          await userService.getTopAlbums({
            user: "castilh0s",
            limit: 5,
            page: 1,
            period: "7day",
          });

          expect(mockedAxios.get).toHaveBeenLastCalledWith("/2.0", {
            params: new URLSearchParams([
              ["user", "castilh0s"],
              ["limit", "5"],
              ["page", "1"],
              ["period", "7day"],
              ["method", "user.getTopAlbums"],
              ...expectedParams,
            ]),
          });
        });

        it("Should call getTopArtists with the right params", async () => {
          await userService.getTopArtists({
            user: "castilh0s",
            limit: 5,
            page: 1,
            period: "7day",
          });

          expect(mockedAxios.get).toHaveBeenLastCalledWith("/2.0", {
            params: new URLSearchParams([
              ["user", "castilh0s"],
              ["limit", "5"],
              ["page", "1"],
              ["period", "7day"],
              ["method", "user.getTopArtists"],
              ...expectedParams,
            ]),
          });
        });

        it("Should call getTopTags with the right params", async () => {
          await userService.getTopTags({ user: "castilh0s", limit: 5 });

          expect(mockedAxios.get).toHaveBeenLastCalledWith("/2.0", {
            params: new URLSearchParams([
              ["user", "castilh0s"],
              ["limit", "5"],
              ["method", "user.getTopTags"],
              ...expectedParams,
            ]),
          });
        });

        it("Should call getTopTracks with the right params", async () => {
          await userService.getTopTracks({
            user: "castilh0s",
            limit: 5,
            page: 1,
            period: "7day",
          });

          expect(mockedAxios.get).toHaveBeenLastCalledWith("/2.0", {
            params: new URLSearchParams([
              ["user", "castilh0s"],
              ["limit", "5"],
              ["page", "1"],
              ["period", "7day"],
              ["method", "user.getTopTracks"],
              ...expectedParams,
            ]),
          });
        });

        it("Should call getWeeklyAlbumChart with the right params", async () => {
          await userService.getWeeklyAlbumChart({
            user: "castilh0s",
            from: "1108296000",
            to: "1108900800",
          });

          expect(mockedAxios.get).toHaveBeenLastCalledWith("/2.0", {
            params: new URLSearchParams([
              ["user", "castilh0s"],
              ["from", "1108296000"],
              ["to", "1108900800"],
              ["method", "user.getWeeklyAlbumChart"],
              ...expectedParams,
            ]),
          });
        });

        it("Should call getWeeklyArtistChart with the right params", async () => {
          await userService.getWeeklyArtistChart({
            user: "castilh0s",
            from: "1108296000",
            to: "1108900800",
          });

          expect(mockedAxios.get).toHaveBeenLastCalledWith("/2.0", {
            params: new URLSearchParams([
              ["user", "castilh0s"],
              ["from", "1108296000"],
              ["to", "1108900800"],
              ["method", "user.getWeeklyArtistChart"],
              ...expectedParams,
            ]),
          });
        });

        it("Should call getWeeklyChartList with the right params", async () => {
          await userService.getWeeklyChartList({ user: "castilh0s" });

          expect(mockedAxios.get).toHaveBeenLastCalledWith("/2.0", {
            params: new URLSearchParams([
              ["user", "castilh0s"],
              ["method", "user.getWeeklyChartList"],
              ...expectedParams,
            ]),
          });
        });

        it("Should call getWeeklyTrackChart with the right params", async () => {
          await userService.getWeeklyTrackChart({
            user: "castilh0s",
            from: "1108296000",
            to: "1108900800",
          });

          expect(mockedAxios.get).toHaveBeenLastCalledWith("/2.0", {
            params: new URLSearchParams([
              ["user", "castilh0s"],
              ["from", "1108296000"],
              ["to", "1108900800"],
              ["method", "user.getWeeklyTrackChart"],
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
        expect(() => new User()).toThrowError(new Error("API key has not set"));
      });
    });
  });
});
