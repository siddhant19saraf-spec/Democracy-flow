# Democracy Flow: Indian Election Assistant

![Project Banner](public/favicon.svg)

**Democracy Flow** is an interactive, visually stunning web application designed to guide users through the Indian democratic process. It simplifies complex electoral procedures into easy-to-understand modules, promoting voter awareness and civic engagement.

## 🌟 Key Features

*   **Interactive Timeline:** A step-by-step visual journey of the Indian election process, from the initial notification by the Election Commission to the final counting of votes.
*   **Educational Flashcards:** 3D interactive flashcards to help users master key terminology like EVM, VVPAT, Model Code of Conduct, NOTA, and more.
*   **Knowledge Check (Quizzes):** A dynamic quiz module with immediate feedback to test users' understanding of the Lok Sabha, voting rights, and electoral rules.
*   **AI Election Assistant:** A fully integrated chat interface powered by Google's Gemini API, prompt-engineered specifically to answer questions about the Indian democratic process neutrally and accurately.

## 📐 Architecture Diagram

The application is built as a React Single Page Application (SPA) using Vite, styled with custom Vanilla CSS and Framer Motion for premium micro-animations. It is containerized using Docker and served via Nginx on Google Cloud Run.

```mermaid
graph TD
    User([Voter / User]) --> UI[React Frontend Application]
    
    subgraph "Core Modules"
        UI --> Timeline[Interactive Timeline]
        UI --> Flashcards[Educational Flashcards]
        UI --> Quiz[Knowledge Check Quiz]
        UI --> Chat[AI Chat Assistant]
    end
    
    Chat <--> |API Requests| Gemini((Google Gemini API))
    
    subgraph "Deployment Strategy"
        UI --> Docker[Docker Container]
        Docker --> Nginx[Nginx Web Server]
        Nginx --> GCP(Google Cloud Run)
    end
```

## 🚀 Tech Stack

*   **Frontend Framework:** React 18, Vite
*   **Routing:** React Router DOM
*   **Animations:** Framer Motion
*   **Icons:** Lucide React
*   **AI Integration:** `@google/genai` (Gemini 2.5 Flash)
*   **Styling:** Vanilla CSS (Glassmorphism, CSS Variables)
*   **Deployment:** Docker, Nginx, Google Cloud Platform (Cloud Run)

## 🛠️ Local Development Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/siddhant19saraf-spec/Democracy-flow.git
    cd Democracy-flow
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up Environment Variables:**
    Create a `.env` file in the root directory and add your Google Gemini API key:
    ```env
    VITE_GEMINI_API_KEY=your_actual_api_key_here
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```
    The app will be available at `http://localhost:5173`.

## ☁️ Deployment to Google Cloud Run

This project is configured for easy deployment to GCP using the included Dockerfile.

1.  Authenticate with GCP:
    ```bash
    gcloud auth login
    gcloud config set project YOUR_PROJECT_ID
    ```
2.  Deploy the service:
    ```bash
    gcloud run deploy election-app --source . --region us-central1 --allow-unauthenticated --port 8080 --set-env-vars VITE_GEMINI_API_KEY="YOUR_API_KEY"
    ```

## 📄 License

This project is open-source and available for educational purposes.
