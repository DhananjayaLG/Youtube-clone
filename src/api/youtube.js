import axios from "axios"

const BASE_URL=import.meta.env.VITE_BASE_URL
const API_KEY=import.meta.env.VITE_API_KEY

export const fetchPopularVideos=async()=>{
    try {
        const response=await axios.get(`${BASE_URL}/videos`,{
            params:{
                part: "snippet,contentDetails,statistics",
                chart: "mostPopular",
                regionCode: "LK",
                maxResults: 20,
                key: API_KEY,
            }
        })
        return response.data.items
    } catch (error) {
        console.log(error)
    }
}

export const getChannelDetails = async (channelId) => {
  try {
    const response = await axios.get(`${BASE_URL}/channels`, {
      params: {
        part: 'snippet,statistics,brandingSettings',
        id: channelId,
        key: API_KEY,
      },
    });
    return response.data.items[0]; // Return first result
  } catch (error) {
    console.error("Error fetching channel details:", error);
    throw error;
  }
};

export const getVideoDetails = async (videoId) => {
  try {
    const response = await axios.get(`${BASE_URL}/videos`, {
      params: {
        part: "snippet,statistics",
        id: videoId,
        key: API_KEY,
      },
    });
    return response.data.items[0]; // return single video details
  } catch (error) {
    console.error("Error fetching video details:", error);
    return null;
  }
};
export const getRelatedVideos = async ({videoId,channelId,categoryId,tags}) => {
  console.log(channelId,categoryId,tags)
  try {
    const relatedRes = await axios.get(`${BASE_URL}/search`, {
      params: {
        part: "snippet",
        type: "video",
        videoCategoryId: categoryId,
        q: tags,
        maxResults: 20,
        order: "relevance",
        key: API_KEY,
      },
    });
    console.log(relatedRes.data.items)

    return relatedRes.data.items.filter((v) => v.id.videoId !== videoId);
  } catch (err) {
    console.error("Error fetching combined filtered videos:", err);
    return [];
  }
};


export const getSearchVideos = async (videoTitle) => {
  if (!videoTitle) return [];
  
  try {
    const response = await axios.get(`${BASE_URL}/search`, {
      params: {
        part: "snippet",
        q: videoTitle,  // Use the video's title as the search query
        type: 'video',  // This is valid when used with 'q'
        maxResults: 20,
        key: API_KEY,
      },
    });
    return response.data.items;
  } catch (error) {
    console.error("Error fetching similar videos:", error.response?.data || error.message);
    return [];
  }
};