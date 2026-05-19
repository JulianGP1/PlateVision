import { useEffect, useRef, useState } from "react";

export default function CameraView() {

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [plates, setPlates] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {

    async function startCamera() {

      try {

        const stream =
          await navigator.mediaDevices.getUserMedia({
            video: {
              facingMode: "user",
              width: 1280,
              height: 720
            }
          });

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }

      } catch (error) {

        console.error("Error cámara:", error);

      }
    }

    startCamera();

  }, []);

  async function detectPlate() {

    if (!videoRef.current || !canvasRef.current) return;

    setLoading(true);

    const video = videoRef.current;
    const canvas = canvasRef.current;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    ctx.drawImage(video, 0, 0);

    canvas.toBlob(async (blob) => {

      if (!blob) return;

      const formData = new FormData();

      formData.append(
        "file",
        blob,
        "capture.jpg"
      );

      try {

        const response = await fetch(
          "http://127.0.0.1:8000/detect",
          {
            method: "POST",
            body: formData,
          }
        );

        const data = await response.json();

        setPlates(data.plates);

      } catch (error) {

        console.error("Error OCR:", error);

      } finally {

        setLoading(false);

      }

    }, "image/jpeg");
  }

  return (
    <div className="w-full flex justify-center">

      <div className="video-container float w-full max-w-5xl">

        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full rounded-2xl"
        />

        <canvas
          ref={canvasRef}
          className="hidden"
        />

        <div className="scan-box w-80 h-28 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

        <div className="scan-line" />

        <div className="plate-panel absolute top-4 left-4 p-4 rounded-xl">

          <p className="text-emerald-400 font-bold mb-2 tracking-widest text-sm">
            MATRÍCULAS DETECTADAS
          </p>

          {plates.length === 0 ? (
            <p className="text-white">
              No detectado
            </p>
          ) : (
            plates.map((plate, index) => (
              <p
                key={index}
                className="plate-text text-3xl font-bold text-white"
              >
                {plate}
              </p>
            ))
          )}

        </div>

        <div className="absolute bottom-4 right-4">
          <button
            onClick={detectPlate}
            disabled={loading}
            className="bg-emerald-400 hover:bg-emerald-300 transition-all text-black px-8 py-4 rounded-xl font-bold text-lg shadow-lg"
          >
            {loading ? "Detectando..." : "Detectar Placa"}
          </button>
        </div>

      </div>

    </div>
  );
}