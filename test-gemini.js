const { GoogleGenerativeAI } = require("@google/generative-ai");

async function run() {
  const apiKey = "AIzaSyDP2ldE_nVsGawQCBa3xp_LDsjAsBt2WQ4";
  const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
  
  try {
    const response = await fetch(url);
    const data = await response.json();
    console.log(data);
  } catch (e) {
    console.error(e);
  }
}

run();
