
import { useEffect, useRef, useState } from "react";

import {
  FaceLandmarker,
  FilesetResolver
} from "@mediapipe/tasks-vision";

export default function useFaceLandmarker() {
  const landmarkerRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;

    async function initialize() {
      try {
        const vision = await FilesetResolver.forVisionTasks(
          "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision/wasm"
        );

        const landmarker =
          await FaceLandmarker.createFromOptions(vision, {
            baseOptions: {
              modelAssetPath:
                "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task"
            },
            runningMode: "VIDEO",
            numFaces: 1,
            outputFaceBlendshapes: true
          });

        if (active) {
          landmarkerRef.current = landmarker;
          setLoaded(true);
        } else {
          landmarker.close();
        }
      } catch (error) {
        console.error("MediaPipe initialization failed:", error);
      }
    }

    initialize();

    return () => {
      active = false;
      landmarkerRef.current?.close();
      landmarkerRef.current = null;
    };
  }, []);

  return { landmarkerRef, loaded };
}
