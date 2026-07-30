````markdown
# 🎥 YouTube Downloader

A server-side rendered YouTube video downloader built with **Node.js**, **Express.js**, **EJS**, **Socket.IO**, and **yt-dlp**.

This project allows users to download YouTube videos while displaying the download progress in real time.

---

## 🚀 Features

- Download YouTube videos
- Real-time download progress using Socket.IO
- Server-side rendering with EJS
- Clean and simple user interface
- MVC project structure

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- EJS
- Socket.IO
- yt-dlp

---

## 📂 Project Structure

```text
youtube-downloader/
│
├── controllers/
├── downloads/
├── public/
│   ├── css/
│   └── js/
├── routes/
├── views/
├── app.js
├── package.json
└── README.md
```

---

## 📦 Prerequisites

Before running this project, make sure you have:

- Node.js installed
- yt-dlp installed globally

Verify the installation:

```bash
yt-dlp --version
```

---

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/<your-username>/youtube-downloader.git
```

Navigate to the project folder:

```bash
cd youtube-downloader
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Or run the production server:

```bash
npm start
```

Open your browser and visit:

```
http://localhost:3000
```

---

## 📌 Current Features

- ✅ Download YouTube videos
- ✅ Live download progress
- ✅ Server-side rendering
- ✅ Automatic file saving to the `downloads` folder

---

## 🚧 Future Improvements

- Video thumbnail preview
- Video title and duration
- Resolution selection (360p, 720p, 1080p)
- MP3 download support
- Download speed and ETA
- Pause and resume downloads
- Download history
- User authentication
- Responsive UI
- Dark mode

---

## 📄 License

This project is open-source and available under the MIT License.
````
