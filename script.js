const video = document.querySelector("#fishing-video");

if (video) {
  video.addEventListener("loadedmetadata", () => {
    const minutes = Math.floor(video.duration / 60);
    const seconds = Math.round(video.duration % 60)
      .toString()
      .padStart(2, "0");
    video.setAttribute("aria-label", `抽水抓鱼小游戏试玩视频，时长 ${minutes}:${seconds}`);
  });

  video.addEventListener("error", () => {
    const frame = video.closest(".video-frame");
    if (!frame || frame.querySelector(".video-error")) return;

    const message = document.createElement("p");
    message.className = "video-error";
    message.textContent = "视频暂时无法加载，请检查 assets/videos/fishing-demo.mp4 是否已随页面一起部署。";
    frame.appendChild(message);
  });
}
