* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body {
  height: 100%;
  overflow-x: hidden;
  font-family: "Helvetica Neue", sans-serif;
}

/* 视频固定 */
.video-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
}

video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 控制滚动长度 */
.scroll-area {
  height: 800vh;
}

/* 文字层 */
.text-layer {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.text-block {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;      /* 若视频亮可改为 #000 */
  font-size: 28px;
  text-align: center;
  opacity: 0;
  letter-spacing: 3px;
  font-weight: 300;
  transition: transform 0.2s ease;
  text-shadow: 0 5px 20px rgba(0,0,0,0.5);
}

/* 日期强调 */
.highlight {
  font-size: 36px;
  letter-spacing: 6px;
}

/* 最后一段 */
.final {
  font-size: 26px;
}