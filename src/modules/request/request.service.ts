/* eslint-disable @typescript-eslint/camelcase */
import { IAlbumGetInfo, IAlbumGetTopTags } from "../album/album.interface";
import {
  IArtistGetInfo,
  IArtistGetTopAlbums,
  IArtistGetTopTags,
} from "../artist/artist.interface";
import {
  ITagGetInfo,
  ITagGetSimilar,
  ITagGetTopAlbums,
  ITagGetTopArtists,
  ITagGetTopTags,
  ITagGetTopTracks,
  ITagGetWeeklyChartList,
} from "../tag/tag.interface";
import {
  ITagGetInfoParams,
  ITagGetSimilarParams,
  ITagGetTopAlbumsParams,
  ITagGetTopArtistsParams,
  ITagGetTopTracksParams,
  ITagGetWeeklyChartListParams,
} from "../tag/params.interface";
import { ITrackGetInfo, ITrackGetTopTags } from "../track/track.interface";
import {
  IUserGetFriends,
  IUserGetInfo,
  IUserGetLovedTracks,
  IUserGetPersonalTags,
  IUserGetRecentTracks,
  IUserGetTopAlbums,
  IUserGetTopArtists,
  IUserGetTopTags,
  IUserGetTopTracks,
  IUserGetWeeklyAlbumChart,
  IUserGetWeeklyArtistChart,
  IUserGetWeeklyChartList,
  IUserGetWeeklyTrackChart,
} from "../user/user.interface";
import {
  IUserGetFriendsParams,
  IUserGetInfoParams,
  IUserGetLovedTracksParams,
  IUserGetPersonalTagsParams,
  IUserGetRecentTracksParams,
  IUserGetTopAlbumsParams,
  IUserGetTopArtistsParams,
  IUserGetTopTagsParams,
  IUserGetTopTracksParams,
  IUserGetWeeklyAlbumChartParams,
  IUserGetWeeklyArtistChartParams,
  IUserGetWeeklyChartListParams,
  IUserGetWeeklyTrackChartParams,
} from "../user/params.interface";
import {
  TAlbumGetInfoParams,
  TAlbumGetTopTagsParams,
} from "../album/params.interface";
import {
  TArtistGetInfoParams,
  TArtistGetTopAlbumsParams,
  TArtistGetTopTagsParams,
} from "../artist/params.interface";
import {
  TTrackGetInfoParams,
  TTrackGetTopTagsParams,
} from "../track/params.interface";

import RequestError from "../error/error.request";
import axios from "axios";

axios.defaults.baseURL = "https://ws.audioscrobbler.com";

type Params =
  | TAlbumGetInfoParams
  | TAlbumGetTopTagsParams
  | TArtistGetInfoParams
  | TArtistGetTopAlbumsParams
  | TArtistGetTopTagsParams
  | ITagGetInfoParams
  | ITagGetSimilarParams
  | ITagGetTopAlbumsParams
  | ITagGetTopArtistsParams
  | ITagGetTopTracksParams
  | ITagGetWeeklyChartListParams
  | TTrackGetInfoParams
  | TTrackGetTopTagsParams
  | IUserGetFriendsParams
  | IUserGetInfoParams
  | IUserGetLovedTracksParams
  | IUserGetPersonalTagsParams
  | IUserGetRecentTracksParams
  | IUserGetTopAlbumsParams
  | IUserGetTopArtistsParams
  | IUserGetTopTagsParams
  | IUserGetTopTracksParams
  | IUserGetWeeklyAlbumChartParams
  | IUserGetWeeklyArtistChartParams
  | IUserGetWeeklyChartListParams
  | IUserGetWeeklyTrackChartParams;
type Response =
  | IAlbumGetInfo
  | IAlbumGetTopTags
  | IArtistGetInfo
  | IArtistGetTopAlbums
  | IArtistGetTopTags
  | ITagGetInfo
  | ITagGetSimilar
  | ITagGetTopAlbums
  | ITagGetTopArtists
  | ITagGetTopTags
  | ITagGetTopTracks
  | ITagGetWeeklyChartList
  | ITrackGetInfo
  | ITrackGetTopTags
  | IUserGetFriends
  | IUserGetInfo
  | IUserGetLovedTracks
  | IUserGetPersonalTags
  | IUserGetRecentTracks
  | IUserGetTopAlbums
  | IUserGetTopArtists
  | IUserGetTopTags
  | IUserGetTopTracks
  | IUserGetWeeklyAlbumChart
  | IUserGetWeeklyArtistChart
  | IUserGetWeeklyChartList
  | IUserGetWeeklyTrackChart;

export class ApiRequest {
  protected createParams(definition: unknown): URLSearchParams {
    const params = new URLSearchParams();

    for (const [key, value] of Object.entries(definition)) {
      if (value === undefined || value === null) {
        continue;
      }

      if (Array.isArray(value)) {
        value.forEach((v) => params.append(key, String(v)));
        continue;
      }

      params.append(key, String(value));
    }

    return params;
  }

  public async lastFm(
    method: string,
    apiKey: string,
    params?: Params,
  ): Promise<Response> {
    const generatedParameters = this.createParams({
      ...params,
      method,
      format: "json",
      api_key: apiKey,
    });

    try {
      const { data } = await axios.get("/2.0", {
        params: generatedParameters,
      });

      return data;
    } catch (err) {
      throw new RequestError(err);
    }
  }
}
