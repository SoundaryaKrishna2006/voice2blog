require("dotenv").config();
const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/process", async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) return res.status(400).json({ error: "Prompt missing" });

    // AI generation
    const aiResponse = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: process.env.MODEL,
        messages: [
          { role: "system", content: "Write a long SEO blog in markdown." },
          { role: "user", content: prompt }
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        },
      }
    );

    const blog = aiResponse.data.choices[0].message.content;

    // File name
    const fileName = `blog-${Date.now()}.md`;

    // Upload to GitHub
    const githubUpload = await axios.put(
      `https://api.github.com/repos/${process.env.GITHUB_USERNAME}/${process.env.GITHUB_REPO}/contents/${fileName}`,
      {
        message: "New AI Blog Post",
        content: Buffer.from(blog).toString("base64"),
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
          "Content-Type": "application/json",
        },
      }
    );

    res.json({
      status: "success",
      blog_url: `https://${process.env.GITHUB_USERNAME}.github.io/${process.env.GITHUB_REPO}/${fileName}`,
    });

  } catch (error) {
    console.error(error.response?.data || error);
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(process.env.PORT, () =>
  console.log(`Server running at http://localhost:${process.env.PORT}`)
);
