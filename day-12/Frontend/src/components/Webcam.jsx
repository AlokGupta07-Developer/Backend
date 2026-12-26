
import { useEffect, useRef, useState } from "react";
import useFaceLandmarker from "../hooks/useFaceLandmarker";
import { analyzeExpression } from "../components/utils/expressionAnalyzer";

export default function Webcam({ onExpression }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);

  const { landmarkerRef, loaded } = useFaceLandmarker();

  const [cameraReady, setCameraReady] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    

    async function startCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: "user",
            width: 640,
            height: 480
          }
        });

        if (!active) {
          stream.getTracks().forEach(track => track.stop());
          return;
        }

        streamRef.current = stream;
        videoRef.current.srcObject = stream;

        await videoRef.current.play();

        if (active) setCameraReady(true);
      } catch (err) {
        if (active) setError(err.message);
      }
    }

    startCamera();

    return () => {
      active = false;
      

      streamRef.current?.getTracks().forEach(
        track => track.stop()
      );
    };
  }, []);

  useEffect(() => {
    if (!loaded || !cameraReady) return;

    let animationId;
    let active = true;
    let lastVideoTime = -1;

    const detect = () => {
      if (!active) return;

      const video = videoRef.current;

      if (
        video &&
        video.readyState >= 2 &&
        video.currentTime !== lastVideoTime
      ) {
        lastVideoTime = video.currentTime;

        const result = landmarkerRef.current?.detectForVideo(
          video,
          performance.now()
        );

        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");

        if (canvas && ctx) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;

          ctx.clearRect(0, 0, canvas.width, canvas.height);

          const landmarks = result?.faceLandmarks?.[0];

          if (landmarks) {
            ctx.fillStyle = "#00ff88";

            landmarks.forEach(point => {
              ctx.beginPath();
              ctx.arc(
                point.x * canvas.width,
                point.y * canvas.height,
                1.5,
                0,
                Math.PI * 2
              );
              ctx.fill();
            });
          }
        }

        const expression = analyzeExpression(
          result?.faceBlendshapes
        );

        onExpression(expression);
      }

      animationId = requestAnimationFrame(detect);
    };

    detect();

    return () => {
      active = false;
      cancelAnimationFrame(animationId);
    };
  }, [loaded, cameraReady, landmarkerRef, onExpression]);

  return (
    <div>
      {error && <p>Camera Error: {error}</p>}

      {!loaded && <p>Loading MediaPipe...</p>}

      <div style={{ position: "absolute", width: "320px" }}>
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          style={{ width: "100%" }}
        />

        <canvas
          ref={canvasRef}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%"
          }}
        />
      </div>
    </div>
  );
}
