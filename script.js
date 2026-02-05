async function analyze() {
  const fileInput = document.getElementById("audioFile");
  const language = document.getElementById("language").value;
  const resultBox = document.getElementById("result");

  if (!fileInput.files.length) {
    resultBox.textContent = "Please select an MP3 file";
    return;
  }

  const file = fileInput.files[0];

  const reader = new FileReader();

  reader.onload = async function () {
    const base64Audio = reader.result.split(",")[1];

    resultBox.textContent = "Analyzing audio...";

    const response = await fetch("/api/voice-detection", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        language: language,
        audioFormat: ".mp3",
        audioBase64: base64Audio
      })
    });

    const data = await response.json();
    resultBox.textContent = JSON.stringify(data, null, 2);
  };

  reader.readAsDataURL(file);
}
