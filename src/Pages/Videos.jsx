import axios from "axios";
import React, { useState, useEffect } from "react";

const Videos = () => {
  const [videos, setVideos] = useState([]);
  const apiKey = "98f69778c5c7a3871a22c4e3f2efcd4d8b79bfb941d0c589f1c92602349d7ac1";

  useEffect(() => {
    getVideos();
  }, []);

  const getVideos = async () => {
    try {
    //   const url = `https://apiv2.allsportsapi.com/football/?met=H2H&APIkey=${apiKey}&firstTeamId=93&secondTeamId=4973`;
    const url = `https://apiv2.allsportsapi.com/football/?&met=Videos&eventId=86392&APIkey=${apiKey}`;
      const { data } = await axios.get(url);
      // console.log(data);
      if (data.success === 1) {
        setVideos(data.result); // ✅ Access the H2H array
      }
    } catch (error) {
      console.error("API error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 pt-40">
      <div className="max-w-3xl mx-auto">

        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Videos
        </h1>

\<div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-1 gap-6">
  {videos.map((video, index) => (
    <div
      key={index}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
    >
      {/* Video Embed */}
      <div className="relative pb-[56.25%]">
        <iframe
          src={video.video_url}
          title={video.video_title_full}
          className="absolute top-0 left-0 w-full h-full"
          frameBorder="0"
          allowFullScreen
        ></iframe>
      </div>

      {/* Video Info */}
      <div className="p-4">
        <h3 className="text-gray-900 dark:text-gray-100 font-semibold text-lg">
          {video.video_title}
        </h3>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
          {video.video_title_full}
        </p>
      </div>
    </div>
  ))}
</div>


        <div className="mt-8 text-center text-gray-500 text-sm">
          Auto-updates every 10 seconds
        </div>
      </div>
    </div>
  );
};

export default Videos;