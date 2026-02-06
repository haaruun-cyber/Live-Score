import axios from "axios";
import React, { useState, useEffect } from "react";

const LiveComments = () => {
  const [livecomments, setLivecomments] = useState({});
  const [loading, setLoading] = useState(true);

  const apiKey = "98f69778c5c7a3871a22c4e3f2efcd4d8b79bfb941d0c589f1c92602349d7ac1";

  useEffect(() => {
    fetchComments();

    const interval = setInterval(() => {
      fetchComments();
    }, 10000); // refresh every 10 seconds

    return () => clearInterval(interval);
  }, []);

  const fetchComments = async () => {
    try {
      const res = await axios.get(
        `https://apiv2.allsportsapi.com/football/?met=Comments&APIkey=${apiKey}&matchId=902316`
      );

      if (res.data.success === 1 && res.data.result) {
        setLivecomments(res.data.result);
      } else {
        setLivecomments({});
      }

      setLoading(false);
    } catch (err) {
      console.error("API error:", err);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 pt-24">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center">Live Comments</h1>

        {loading ? (
          <p className="text-center text-gray-500">Loading comments...</p>
        ) : Object.keys(livecomments).length === 0 ? (
          <p className="text-center text-gray-500">No comments available</p>
        ) : (
          <div className="space-y-4">
            {Object.entries(livecomments).map(([matchId, commentsArray]) => (
              <div key={matchId} className="bg-white rounded-2xl shadow p-6">
                <h2 className="text-xl font-semibold mb-4 text-gray-800">
                  Match ID: {matchId} ({commentsArray.length} comments)
                </h2>

                <div className="divide-y divide-gray-200">
                  {commentsArray.map((comment, idx) => (
                    <div key={idx} className="py-2 flex flex-col md:flex-row md:justify-between md:items-center">
                      <div className="flex items-center space-x-2">
                        {comment.comments_time && (
                          <span className="text-sm text-gray-500 w-16">{comment.comments_time}</span>
                        )}
                        {comment.comments_state_info && (
                          <span className="text-blue-600 font-medium">{comment.comments_state_info}</span>
                        )}
                      </div>
                      <p className="mt-1 md:mt-0 text-gray-700">{comment.comments_text}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        <p className="text-center text-sm text-gray-400 mt-10">
          Auto refresh every 10 seconds
        </p>
      </div>
    </div>
  );
};

export default LiveComments;