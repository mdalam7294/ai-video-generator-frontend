async function generateVideo() {
  const scriptText = document.getElementById("scriptInput").value;
  const voice = document.getElementById("voiceSelect").value;
  const loader = document.getElementById("loader");
  const videoPreview = document.getElementById("videoPreview");
  const downloadBtn = document.getElementById("downloadBtn");

  if (!scriptText) {
    alert("Please enter a script.");
    return;
  }

  loader.classList.remove("hidden");

  try {
    const response = await fetch("YOUR_BACKEND_URL/generate-video", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ text: scriptText, voice: voice })
    });

    const data = await response.json();

    videoPreview.src = data.videoUrl;
    videoPreview.classList.remove("hidden");

    downloadBtn.href = data.videoUrl;
    downloadBtn.classList.remove("hidden");

  } catch (error) {
    alert("Error generating video.");
  }

  loader.classList.add("hidden");
}
