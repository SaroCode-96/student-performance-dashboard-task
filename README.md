# Student Performance Dashboard

A beautiful, interactive Student Performance Dashboard with full CRUD operations, advanced data visualization, real-time charts, and a modern, responsive design inspired by academic platforms.

![Student Performance Dashboard Screenshot](placeholder.png)
*(Replace `placeholder.png` with a screenshot of the application)*

## ✨ Features

-   **🎨 Modern & Responsive Design**: A professional, academic-blue theme with a collapsible sidebar, light/dark mode, elegant shadows, and smooth animations. The UI is fully responsive and optimized for all screen sizes.
-   **📊 Interactive Dashboard**: Get a real-time overview of key metrics like total students, average score, and passing rate. Visualize data with interactive bar charts for subject performance and pie charts for grade distribution.
-   **✏️ Full CRUD Operations**: Easily manage student records with complete Create, Read, Update, and Delete functionality.
    -   **Add**: Add new students with a validated form, featuring auto-generated Registered IDs.
    -   **Edit**: Update student information and scores through an intuitive modal form.
    -   **Delete**: Safely remove student records with a confirmation prompt.
    -   **View**: Preview detailed student information and performance breakdowns in a clean modal.
-   **📈 Advanced Data Table**:
    -   **Search**: Instantly find students by name or Registered ID.
    -   **Filter**: Narrow down the student list by grade.
    -   **Sort**: Sort the student list by name or overall percentage.
-   **📚 Subjects Overview**: A dedicated view to analyze class performance on a per-subject basis, featuring modern circular progress bars for a clear visual representation.
-   **💾 Data Persistence**: All student data, the current theme, and active view are saved to the browser's `localStorage`, so your information and preferences persist between sessions.
-   **🌗 Theme Toggle**: Switch between a clean light mode and a sleek dark mode to suit your preference.

## 🛠️ Tech Stack

-   **Frontend**: React, TypeScript
-   **Styling**: Tailwind CSS
-   **Charts**: Recharts
-   **Build**: No build step required; runs directly in the browser using ES Modules and CDN links.

## 🚀 Getting Started

This project is designed to run directly in the browser without any complex build steps. The recommended way to run it for development is with a local server, which provides a better experience with features like hot-reloading.

### Prerequisites

-   A modern web browser (e.g., Chrome, Firefox, Safari, Edge).
-   A code editor, such as [Visual Studio Code](https://code.visualstudio.com/).

### Running the Project

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/student-performance-dashboard.git
    ```
2.  **Navigate to the project directory:**
    ```bash
    cd student-performance-dashboard
    ```
3.  **Open the project in your code editor (e.g., VS Code):**
    ```bash
    code .
    ```
4.  **Run with a local server (VS Code Live Server Example):**
    -   If you don't have it, install the [**Live Server**](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension from the VS Code Marketplace.
    -   Right-click the `index.html` file in the editor's file explorer.
    -   Select "**Open with Live Server**".
    -   This will automatically open the application in your default web browser.

## 📄 How to Use

1.  **Navigate the Dashboard**: Use the sidebar to switch between the **Dashboard**, **Students**, and **Subjects** views. The app will remember your last view when you reload the page.
2.  **Manage Students**:
    -   Go to the **Students** tab.
    -   Click **Add Student** to open a form and create a new student record.
    -   Use the **search bar** to find students by name or ID, or use the **dropdown** to filter by grade.
    -   Click the table headers for **Name** or **Overall %** to sort the list.
    -   Use the action icons on each row to **Preview**, **Edit**, or **Delete** a student's record. You will receive a confirmation message after each action.
3.  **Analyze Performance**:
    -   The **Dashboard** gives you a high-level overview of student performance with charts and key stats.
    -   The **Subjects** view shows the average class score for each subject.
4.  **Change Theme**: Click the sun/moon icon in the header to toggle between light and dark modes. Your preference will be saved for your next visit.

## 📁 File Structure

```
.
├── components/
│   ├── icons/              # Reusable SVG icon components
│   ├── Dashboard.tsx       # Main dashboard view with charts
│   ├── Header.tsx          # Top navigation bar
│   ├── Sidebar.tsx         # Side navigation menu
│   ├── Students.tsx        # Student list, table, and CRUD triggers
│   ├── Subjects.tsx        # Subject overview page
│   ├── StatCard.tsx        # Reusable card for key metrics
│   ├── StudentFormModal.tsx # Modal for adding/editing students
│   ├── StudentPreviewModal.tsx # Modal for viewing student details
│   ├── DeleteConfirmationModal.tsx # Modal for delete confirmation
│   └── Toast.tsx           # Success message popup component
├── App.tsx                 # Main application component, state management
├── constants.ts            # Initial student data and subjects list
├── types.ts                # TypeScript type definitions
├── index.html              # Main HTML entry point
├── index.tsx               # React root renderer
└── metadata.json           # Application metadata
```
