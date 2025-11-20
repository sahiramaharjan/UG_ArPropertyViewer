# 🏠 Exterior View of Architecture of Property using AR  

### 📖 Overview  
**Exterior View of Architecture of Property using AR** is a **web-based Augmented Reality (AR) application** that allows users to visualize 3D models of architectural properties in their real-world environment directly through their **mobile browser** — no app installation required.  

This project enhances **architectural visualization** and **real estate presentation** by bridging the gap between design and reality.  
Users can view, interact with, and customize building exteriors in a realistic, immersive way using **Three.js** and **WebXR** technology.  

---

## 🎯 Project Objectives  
- Provide an **interactive AR experience** for exploring exterior property designs.  
- Allow users to **view, scale, and position 3D models** of houses in their surroundings.  
- Enable **basic customization** (garden layout, lighting, outdoor features).  
- Build a **browser-based solution** to remove the need for native app installation.  

---

## ⚙️ Technologies Used  

| Category | Technology |
|-----------|-------------|
| **Frontend** | React.js, Tailwind CSS |
| **3D Rendering** | Three.js |
| **Augmented Reality** | WebXR API |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB |
| **Storage** | Firebase Storage (for `.glb/.gltf` models) |
| **3D Modeling Tools** | Blender, Sketchfab Assets |
| **Hosting** | Vercel |

---

## 💡 Key Features  
- 🏗️ **Real-time 3D Model Rendering:** Display detailed property exteriors using Three.js.  
- 📱 **AR Mode (WebXR):** View models directly in the real world via mobile browser.  
- ⚙️ **Interactive Customization:** Change exterior elements (garden, pathways, wall colors).  
- 💾 **Cloud Integration:** 3D assets stored in Firebase; property data in MongoDB.  
- 🌐 **Cross-Platform Access:** Works on Android and iOS browsers supporting WebXR.  
- 🧭 **User-Friendly Interface:** Clean, responsive design with smooth navigation.  

---

## 🧩 System Architecture  
```
Frontend (React + Three.js + WebXR)
        |
        | REST API Calls
        v
Backend (Node.js + Express)
        |
        | MongoDB for property info
        | Firebase Storage for 3D models
        v
Database + Cloud Assets
```

---

## 🚀 Getting Started  

### 1️⃣ Clone the Repository  
```bash
git clone https://github.com/sahiramaharjan/AR_PropertyViewer.git
cd AR_PropertyViewer
```

### 2️⃣ Install Dependencies  
```bash
npm install
```

<!-- ### 3️⃣ Setup Environment Variables  
Create a `.env` file inside the backend directory:  
```
MONGO_URI=your_mongodb_connection_string
FIREBASE_API_KEY=your_firebase_api_key
``` -->

### 4️⃣ Run the Application  
```bash

npm run dev
```

### 5️⃣ Open in Browser  
```
http://localhost:3000
```
> 📱 For AR experience, open on a mobile device that supports WebXR (Chrome or Safari).

---

## 🧠 How It Works  
1. The user visits the web app and selects a property.  
2. The app fetches property details and 3D model URLs from MongoDB and Firebase.  
3. The selected model is rendered using **Three.js**.  
4. When “View in AR” is clicked, **WebXR** activates the phone’s camera and places the model in the real world.  
5. The user can move, rotate, and scale the model for exploration.  

---
<!-- 
## 🧪 Testing  
- ✅ **Frontend Testing:** Jest + React Testing Library  
- ✅ **Backend Testing:** Postman API validation  
- ✅ **Cross-browser Testing:** Chrome (Android), Safari (iOS)  
- ✅ **Performance Optimization:** Compressed 3D models (<5MB)  

--- -->

## 🧱 Future Enhancements  
- ✋ Gesture-based interaction (rotate and scale using hand gestures).  
- 🌤️ Environment-based lighting (day/night mode).  
- 📍 GPS-based placement for real property locations.  
- 💾 Offline mode for cached 3D models.  

---

## 👩‍💻 Developer  
**Sahira Maharjan**  
BSc (Hons) Computer Science & Software Engineering  
PCPS College | University of Bedfordshire  

---

## 📜 License  
This project is developed as part of the **Research Methodology and Emerging Technology** module.  
It is intended for **academic demonstration purposes only**.

---

⭐ *If you like this project, give it a star on GitHub!* ⭐
