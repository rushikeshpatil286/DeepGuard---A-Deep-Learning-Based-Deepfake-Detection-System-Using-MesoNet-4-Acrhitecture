# DeepGuard: A Deep Learning-Based Deepfake Detection System Using MesoNet-4

DeepGuard is an AI-powered web application that detects manipulated (deepfake) videos using the MesoNet-4 Convolutional Neural Network architecture. The system extracts video frames, analyzes facial regions using deep learning, and predicts whether the uploaded video is **Real** or **Deepfake**.

## 📌 Features

- 🎥 Upload video files for analysis
- 🤖 Deepfake detection using MesoNet-4 CNN
- 📷 Automatic frame extraction from uploaded videos
- 🧠 Frame-wise prediction with confidence scoring
- 📊 Overall video classification (Real / Deepfake)
- 🌐 Interactive web interface built with React
- ⚡ Flask REST API backend

---

## 🛠️ Tech Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

### Backend
- Python
- Flask
- OpenCV
- TensorFlow / Keras
- NumPy

### Deep Learning
- MesoNet-4 Architecture
- CNN (Convolutional Neural Network)

---

## 📂 Project Structure

```
DeepGuard/
│
├── client/                 # React Frontend
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/                 # Flask Backend
│   ├── models/
│   ├── dataset/
│   ├── raw_videos/
│   ├── app.py
│   ├── mesonet.py
│   ├── utils.py
│   ├── train.py
│   └── requirements.txt
│
├── research/
├── package.json
├── README.md
└── .gitignore
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/rushikeshpatil286/DeepGuard---A-Deep-Learning-Based-Deepfake-Detection-System-Using-MesoNet-4-Acrhitecture.git

cd DeepGuard---A-Deep-Learning-Based-Deepfake-Detection-System-Using-MesoNet-4-Acrhitecture
```

---

## Backend Setup

Create a virtual environment

```bash
python -m venv venv
```

Activate virtual environment

### Windows

```bash
venv\Scripts\activate
```

Install dependencies

```bash
pip install -r server/requirements.txt
```

Run Flask Server

```bash
python server/app.py
```

The backend will start on

```
http://localhost:5000
```

---

## Frontend Setup

Navigate to the client folder

```bash
cd client
```

Install dependencies

```bash
npm install
```

Run React Application

```bash
npm run dev
```

The frontend will start on

```
http://localhost:5173
```

---

## 🧠 Workflow

1. User uploads a video.
2. Flask backend receives the video.
3. OpenCV extracts frames.
4. MesoNet-4 analyzes each frame.
5. Confidence scores are generated.
6. Final prediction is displayed as:

- ✅ Real
- ❌ Deepfake

---

## 📸 Sample Dataset

The repository includes sample videos and extracted frames for testing the application.

---

## Future Enhancements

- Live webcam deepfake detection
- Heatmap visualization
- Confidence graph
- Batch video analysis
- Model performance dashboard
- User authentication
- Cloud deployment

---

## Author

**Rushikesh Patil**

- MCA Student
- Software Engineer Aspirant
- Python | Flask | React | Deep Learning | Machine Learning

GitHub:
https://github.com/rushikeshpatil286

LinkedIn:
(Add your LinkedIn Profile URL)

---

## License

This project is developed for educational and research purposes.
