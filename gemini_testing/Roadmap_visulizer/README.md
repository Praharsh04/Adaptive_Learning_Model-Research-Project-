# AI/ML Career Roadmap Visualizer

This is an interactive web application that allows users to visualize and track their progress on a personalized AI/ML career roadmap. It's built with React, TailwindCSS, and Vite, and it uses a local folder to store user-specific roadmap data in JSON format.

## Features

*   **User ID Input:** On load, the application prompts the user to enter their User ID.
*   **Dynamic JSON Loading:** The application fetches the roadmap JSON file from the `/users` folder based on the entered User ID.
*   **Automatic File Creation:** If a JSON file for the user doesn't exist, a new one is created automatically using a predefined schema.
*   **Interactive Roadmap:** The roadmap is rendered as a visual, interactive flowchart. Milestones can be expanded and collapsed to view sub-milestones and resources.
*   **Progress Tracking:** Users can mark milestones as completed, and their progress is saved back to their JSON file.
*   **Clickable Resources:** Each resource in the roadmap is a clickable link that opens in a new tab.
*   **Responsive Design:** The application is fully responsive and works on both desktop and mobile devices.

## Getting Started

### Prerequisites

*   Node.js (v14 or later)
*   npm

### Installation

1.  **Clone the repository:**

    ```bash
    git clone <repository-url>
    ```

2.  **Navigate to the project directory:**

    ```bash
    cd gemini_testing/Roadmap_visulizer
    ```

3.  **Install the dependencies:**

    ```bash
    npm install
    ```

### Running the Development Server

1.  **Start the Vite development server:**

    ```bash
    npm run dev
    ```

2.  **Open your browser:**

    Open your web browser and navigate to `http://localhost:5173` (or the address shown in your terminal).

## Usage

1.  **Enter your User ID:** When the application loads, you will be prompted to enter your User ID. This can be any string (e.g., your name, a number, etc.).

2.  **Load your roadmap:** Click the "Load" button to load your personalized roadmap. If you are a new user, a new roadmap will be created for you.

3.  **Interact with the roadmap:**

    *   **Mark milestones as complete:** Click the checkbox next to a milestone to mark it as complete. Your progress will be saved automatically.
    *   **Expand/collapse milestones:** Click on a milestone to expand or collapse it. This will show or hide the sub-milestones and resources.
    *   **Access resources:** Click on the resource links to open them in a new tab.

## File Structure

```
/gemini_testing/Roadmap_visulizer
├── /public
│   └── index.html
├── /src
│   ├── /components
│   │   ├── RoadmapSection.tsx
│   │   ├── UserInput.tsx
│   │   └── ...
│   ├── /contexts
│   │   └── UserProvider.tsx
│   ├── /hooks
│   │   └── useProgressTracking.ts
│   ├── /pages
│   │   ├── Index.tsx
│   │   └── Roadmap.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── ...
├── /users
│   ├── 100.json
│   └── ...
├── package.json
├── tailwind.config.ts
└── vite.config.ts
```

*   **`/public`:** Contains the main HTML file.
*   **`/src`:** Contains the main source code for the application.
*   **`/src/components`:** Contains the reusable React components.
*   **`/src/contexts`:** Contains the React context providers.
*   **`/src/hooks`:** Contains the custom React hooks.
*   **`/src/pages`:** Contains the main pages of the application.
*   **`/users`:** Contains the user-specific roadmap JSON files.

## Technologies Used

*   **React:** A JavaScript library for building user interfaces.
*   **TailwindCSS:** A utility-first CSS framework for rapid UI development.
*   **Vite:** A fast build tool and development server for modern web projects.
*   **TypeScript:** A typed superset of JavaScript that compiles to plain JavaScript.
*   **@radix-ui/react-collapsible:** A set of accessible and unstyled UI components.
*   **lucide-react:** A library of simply beautiful icons.