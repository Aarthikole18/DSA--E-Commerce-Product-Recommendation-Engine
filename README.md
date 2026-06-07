# 🛍️ AI-Powered E-Commerce Product Recommendation Engine

An intelligent full-stack web application that recommends products using **Machine Learning (TF-IDF + Cosine Similarity)** with a modern, responsive UI built using React and Tailwind CSS.

---

## 📌 Features

- 🔍 Smart product search & filtering  
- 🤖 AI-based recommendation system  
- 📊 TF-IDF + Cosine Similarity model  
- 🛍 Trending products section  
- 🎯 Category-based filtering  
- 📈 Recommendation confidence scoring  
- 🎨 Modern glassmorphism UI (Tailwind CSS)  
- ⚡ FastAPI backend for high performance  
- 📱 Fully responsive design  

---

## 🧠 Tech Stack

### Frontend
- React.js (Vite)  
- Tailwind CSS  
- Axios  
- React Router  

### Backend
- FastAPI  
- Python  
- Scikit-learn (TF-IDF, Cosine Similarity)  
- Pandas  
- NumPy  

---

## 📁 Project Structure

client/ → React frontend  
server/ → FastAPI backend  
│── app/  
│   ├── routes/  
│   ├── recommendation/  
│   └── models/  
└── main.py  

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

git clone https://github.com/your-username/repo-name.git  
cd repo-name  

---

### 2️⃣ Backend Setup

cd server  
python -m venv venv  
venv\Scripts\activate   # Windows  

pip install -r requirements.txt  
uvicorn main:app --reload  

Backend runs at:  
http://127.0.0.1:8000  

---

### 3️⃣ Frontend Setup

cd client  
npm install  
npm run dev  

Frontend runs at:  
http://localhost:5173  

---

## 📡 API Endpoints

GET /products  
GET /recommend/{product_name}  

---

## 🧪 How It Works

Product data is vectorized using TF-IDF  
Similarity is calculated using Cosine Similarity  
Top matching products are returned as recommendations  
Frontend displays results dynamically with confidence scores  

---

## 📊 Example Output

iPhone 15 → Samsung Galaxy S24, MacBook Air M3  
Nike Shoes → Adidas Sneakers, Puma Shoes  

---

## 🔮 Future Improvements

- 🧠 Deep Learning-based recommendations  
- 🖼 Product image integration  
- 👤 User-based personalization  
- 📊 Analytics dashboard  
- ☁️ Cloud deployment (AWS / Vercel / Render)  

---

## 🙏 Acknowledgements

Mentor: Umesh Yadav Sir  
Organization: IIP & EDC-IIT Delhi  

---

## 📜 License

This project is open-source and available under the MIT License.

---

## ⭐ If you like this project

Give it a star ⭐ on GitHub and connect with me on LinkedIn!
