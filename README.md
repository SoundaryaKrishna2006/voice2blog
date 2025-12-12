# 🎤 Voice2Blog – AI Powered Blog Generator from Voice Notes  
### Built for SpeakSpace Annual Hackathon | Sponsored by Alpha AI

Voice2Blog is a workflow backend that converts voice notes from SpeakSpace into **SEO-friendly blog articles** using OpenRouter AI models and publishes them to GitHub Pages.

---

## 🚀 Features
- Converts any voice note into a clean blog article  
- Uses OpenRouter LLaMA 3.1/DeepSeek/GPT models  
- Simple REST API endpoint (`/process`)  
- Fully compatible with SpeakSpace Custom Actions  
- Safe, fast, production-ready workflow  
- Auto-publishes output to a GitHub repository

---

## 🧠 How It Works

SpeakSpace → sends this payload to your API:

```json
{
  "prompt": "Your blog instruction + note text",
  "note_id": "xxxx",
  "timestamp": "2025-12-09T10:55:00Z"
}
