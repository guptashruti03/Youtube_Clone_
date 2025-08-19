import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { RootState } from "..";
import { HomePageVideos } from "../../Types";
import { parseData } from "../../utils";
import { YOUTUBE_API_URL } from "../../utils/constants";

// Define the return type for the async thunk
interface HomePageVideosResponse {
  parsedData: HomePageVideos[];
  nextPageToken: string;
}

const API_KEY = process.env.REACT_APP_YOTUBE_DATA_API_KEY;

export const getHomePageVideos = createAsyncThunk<HomePageVideosResponse, boolean>(
  "youtubeApp/homePageVideos",
  async (isNext: boolean, { getState }) => {
    const {
      youtubeApp: { nextPageToken: nextPageTokenFromState, videos },
    } = getState() as RootState;

    // Fetch video data from YouTube API
    const {
      data: { items, nextPageToken },
    } = await axios.get(
      `${YOUTUBE_API_URL}/search?maxResults=20&q="reactjs projects"&key=${API_KEY}&part=snippet&type=video&${
        isNext ? `pageToken=${nextPageTokenFromState}` : ""
      }`
    );

    // Parse the data
    const parsedData: HomePageVideos[] = await parseData(items);

    // Return the combined parsed data and nextPageToken
    return { parsedData: [...videos, ...parsedData], nextPageToken };
  }
);
