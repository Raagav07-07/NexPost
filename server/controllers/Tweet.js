const { TwitterApi } = require("twitter-api-v2");
const Tweet = require("../models/Post.js");
const { Buffer } = require("buffer");
const TwitterClient = new TwitterApi({
  appKey: "hv8Jskj7NZweNwsOLm96EEAUd",
  appSecret: "lnE1TZTMTBQd8FJVWe8pzRLQDIWwqbq0S649mg5hQGt5QAyvsv",
  accessToken: "1803369772786262016-hlbfmCqJVRlSHLazMGcBBWBkCpeDVs",
  accessSecret: "IrBRvUJLHwBbXGHVLuAdDQ1NpM4ONsPt5MUZUWvZ3LfiH",
});
async function UploadMedia(imagePath) {
  const imageBuffer = Buffer.from(imagePath.data.buffer);
  const mediaId = await TwitterClient.v1.uploadMedia(imageBuffer, {
    mimeType: imagePath.contentType,
  });
  return mediaId;
}
async function ProcessTweet(tweet)  {
  try {
    const mediaId = await UploadMedia(tweet.post);
    await TwitterClient.v2.tweet({
      text: tweet.caption,
      media: { media_ids: [mediaId] },
    });
    await Tweet.findByIdAndUpdate(tweet._id, { status: "posted" });
  } catch (err) {
    console.log("tweet failed:", err);
    await Tweet.findByIdAndUpdate(tweet._id, { status: "failed" });
  }
}
module.exports = ProcessTweet;
