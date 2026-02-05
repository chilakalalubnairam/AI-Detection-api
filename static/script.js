async function analyze() {
    const file = document.getElementById("audioFile").files[0];
    const language = document.getElementById("language").value;
  
    if (!file) {
      alert("Upload an MP3 file");
      return;
    }
  
    const reader = new FileReader();
    reader.onload = async () => {
      const base64Audio = reader.result.split(",")[1];
  
      const response = await fetch("/api/voice-detection", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": "fa1a4809ae2f89bf47874062707e237652e5037b86e71ea2a6a9d986e8f2c739"
        },
        body: JSON.stringify({
          language: language,
          audioFormat: "mp3",
          audioBase64: base64Audio
        })
      });
  
      const data = await response.json();
      document.getElementById("result").textContent =
        JSON.stringify(data, null, 2);
    };
  
    reader.readAsDataURL(file);
  }
  