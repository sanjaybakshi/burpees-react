import { useRef, useState, useEffect } from "react";

export default function App() {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [ready, setReady] = useState(false);

  async function startCamera() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" } // simple constraints
      });
      streamRef.current = stream;
      const video = videoRef.current;
      video.srcObject = stream;
      await video.play();

      if (video.readyState < 2) {
        await new Promise(res => video.addEventListener("loadedmetadata", res, { once: true }));
      }
      setReady(true);
    } catch (e) {
      alert(`${e.name || "Error"}: ${e.message || e}`);
      console.error(e);
    }
  }

  // Stop camera when leaving/reloading
  useEffect(() => {
    return () => streamRef.current?.getTracks()?.forEach(t => t.stop());
  }, []);

  return (
    <div style={{ padding: 16, fontFamily: "system-ui, -apple-system, sans-serif" }}>
      <button onClick={startCamera} disabled={ready} style={{ marginBottom: 12 }}>
        {ready ? "Camera running" : "Start camera"}
      </button>

      <video
        ref={videoRef}
        autoPlay
        playsInline
        style={{ maxWidth: "100%", border: "1px solid #ddd", borderRadius: 8 }}
      />
    </div>
  );
}