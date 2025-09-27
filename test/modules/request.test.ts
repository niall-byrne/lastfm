/* eslint-disable max-lines-per-function */
/* eslint-disable @typescript-eslint/ban-ts-ignore */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/camelcase */
import axios, { AxiosError } from "axios";
import { ApiRequest } from "../../src/modules/request/request.service";
import RequestError from "../../src/modules/error/error.request";

jest.mock("axios");

const mockedAxios = axios as jest.Mocked<typeof axios>;

const mockAxiosError: AxiosError = {
  isAxiosError: true,
  toJSON: jest.fn(),
  config: undefined,
  name: "Mock Name",
  message: "Test Error Message",
};

describe("Request test", () => {
  const mockApiKey = "SOME_NICE_API_KEY";
  const mockApiResponse = { mock: "api response" };
  const mockMethod = "user.getInfo";
  const mockParams = { user: "castilh0s" };
  let requestService: ApiRequest;

  beforeEach(() => jest.resetAllMocks());

  describe("Constructor test", () => {
    it("should take no parameters", () => {
      requestService = new ApiRequest();
    });
  });

  describe("Method tests", () => {
    beforeEach(() => (requestService = new ApiRequest()));

    describe("lastFm", () => {
      describe("when a request is made with undefined parameters", () => {
        beforeEach(() =>
          mockedAxios.get.mockImplementationOnce(async () => ({
            data: mockApiResponse,
          })),
        );

        const arrange = async (): Promise<void> => {
          (await requestService.lastFm(mockMethod, mockApiKey, {
            ...mockParams,
            limit: undefined,
          })) as unknown as typeof mockApiResponse;
        };

        it("should call axios without the undefined params", async () => {
          await arrange();
          expect(mockedAxios.get).toHaveBeenCalledTimes(1);
          expect(mockedAxios.get).toHaveBeenCalledWith("/2.0", {
            params: new URLSearchParams([
              ...new URLSearchParams(mockParams),
              ["method", mockMethod],
              ["format", "json"],
              ["api_key", mockApiKey],
            ]),
          });
        });
      });

      describe("when a request is made with a parameter comprising an array", () => {
        beforeEach(() =>
          mockedAxios.get.mockImplementationOnce(async () => ({
            data: mockApiResponse,
          })),
        );

        const arrange = async (): Promise<void> => {
          (await requestService.lastFm(mockMethod, mockApiKey, {
            user: ["User1", "User2"] as unknown as string,
          })) as unknown as typeof mockApiResponse;
        };

        it("should call axios without the undefined params", async () => {
          await arrange();
          expect(mockedAxios.get).toHaveBeenCalledTimes(1);
          expect(mockedAxios.get).toHaveBeenCalledWith("/2.0", {
            params: new URLSearchParams([
              ...new URLSearchParams([
                ["user", "User1"],
                ["user", "User2"],
              ]),
              ["method", mockMethod],
              ["format", "json"],
              ["api_key", mockApiKey],
            ]),
          });
        });
      });

      describe("When a request is successful", () => {
        let response: { mock: string };

        beforeEach(() =>
          mockedAxios.get.mockImplementationOnce(async () => ({
            data: mockApiResponse,
          })),
        );

        const arrange = async (): Promise<void> => {
          response = (await requestService.lastFm(
            mockMethod,
            mockApiKey,
            mockParams,
          )) as unknown as typeof mockApiResponse;
        };

        it("should return the API response ", async () => {
          await arrange();
          expect(response).toBe(mockApiResponse);
        });

        it("should call axios with the correct params", async () => {
          await arrange();
          expect(mockedAxios.get).toHaveBeenCalledTimes(1);
          expect(mockedAxios.get).toHaveBeenCalledWith("/2.0", {
            params: new URLSearchParams([
              ...new URLSearchParams(mockParams),
              ["method", mockMethod],
              ["format", "json"],
              ["api_key", mockApiKey],
            ]),
          });
        });
      });

      describe("When a request is NOT successful", () => {
        beforeEach(() =>
          mockedAxios.get.mockImplementationOnce(() => {
            throw mockAxiosError;
          }),
        );

        it("Should raise a request error when the status fails", async () => {
          const expectedError = new RequestError(mockAxiosError);

          expect(
            requestService.lastFm(mockMethod, mockApiKey, mockParams),
          ).rejects.toMatchObject(expectedError);
        });
      });
    });
  });
});
