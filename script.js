async function generateLecture() {
  const topic = document.getElementById("topicInput").value.trim();
  const output = document.getElementById("output");

  if (!topic) {
    output.innerText = "Please type a topic first!";
    return;
  }

  output.innerText = "Generating lecture... please wait ⏳";

  try {
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        topic,
        audience: "High School",
        length: "5 minutes",
        theme: "Minimalist",
      }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Server error");

    output.innerHTML = `<h3>Lecture Output:</h3><pre>${data.text}</pre>`;
  } catch (err) {
    console.error(err);
    output.innerHTML = `<p style='color:red;'>${err.message}</p>`;
  }
}
