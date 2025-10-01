## AI-Powered Interview Assistant**

An intelligent, AI-driven platform designed to **simulate real-world technical interviews**.  
This application helps candidates evaluate their knowledge with **resume-based, dynamically generated questions**, provides **instant feedback**, and calculates a **final score with a comprehensive summary**.

🔗 **Live Demo:** [AI Interview Assistant](https://swipe-project-frontend-d4dk.vercel.app/) <br/>
**AI-Powered Interview Assistant backend github repo**  https://github.com/Abbaskasturi/Swipe-project-backend

---

## Key Features

-  **Smart Resume Parsing**: Upload a PDF or DOCX resume to automatically extract key details (name, email, phone).
-  **Dynamic AI Question Generation**: Timed 6-question interview (2 Easy → 2 Medium → 2 Hard) tailored for full-stack roles.
-  **Timed Responses**:  
  - Easy → 20s  
  - Medium → 60s  
  - Hard → 120s  
  Questions auto-progress when time runs out.
-  **AI-Powered Evaluation**: Real-time scoring with constructive feedback.
-  **Interviewer Dashboard**: Ranked candidate list, detailed chat history, and AI-generated hiring summary.
-  **Persistent Sessions**: Resume exactly where you left off with a "Welcome Back" modal, even after refresh.

---

##  Tech Stack

- **Frontend**: React.js  
- **State Management**: Redux Toolkit + Redux Persist  
- **UI Library**: Ant Design  
- **Styling**: CSS  
- **Backend API**: Node.js / Express (for AI interaction)

---

##  Quick Setup (One Command)

Clone the repo and run the setup script directly:

```bash
git clone https://github.com/your-username/Swipe-project-frontend.git
cd Swipe-project-frontend
bash <(curl -s https://raw.githubusercontent.com/your-username/Swipe-project-frontend/main/setup.sh)
npm install
npm start

