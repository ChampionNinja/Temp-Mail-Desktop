# 📧 TempMail Desktop

A sleek, professional, and cross-platform desktop application for generating and managing temporary email addresses. Built with Electron, React, and powered by the Mail.tm API.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Electron](https://img.shields.io/badge/Electron-39.x-47848F?logo=electron)
![React](https://img.shields.io/badge/React-19.x-61DAFB?logo=react)
![Tailwind](https://img.shields.io/badge/Tailwind-3.x-38B2AC?logo=tailwind-css)

## ✨ Features

-   **Instant Generation:** Create disposable email addresses with a single click.
-   **Real-time Inbox:** Automatic polling every 5 seconds to ensure you never miss a message.
-   **Desktop Notifications:** Native OS notifications for new incoming emails.
-   **Smart OTP Detection:** Automatically identifies verification codes (4-8 digits) and provides a quick-copy button.
-   **HTML Rendering:** Clean and safe rendering of email content with sanitization.
-   **Session Persistence:** Your current temp mail address and inbox persist even after closing the app.
-   **Dark Mode Support:** A beautiful UI that adapts to your preference.
-   **Privacy Focused:** No backend, no tracking. All session data is stored locally.
-   **Safe Browsing:** All links in emails are intercepted and opened in your system's default browser.

## 🚀 Tech Stack

-   **Frontend:** React 19, TypeScript
-   **Desktop:** Electron
-   **Styling:** Tailwind CSS
-   **Icons:** Lucide React
-   **API:** [Mail.tm](https://mail.tm/)
-   **Utilities:** DOMPurify, date-fns, clsx

## 🛠️ Installation & Setup

### Prerequisites

-   [Node.js](https://nodejs.org/) (v18 or higher)
-   npm (included with Node.js)

### Steps

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/yourusername/tempmailtool.git
    cd tempmailtool
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run in development mode:**
    ```bash
    npm run dev
    ```

4.  **Build for production:**
    ```bash
    # Windows
    npm run build:win

    # macOS
    npm run build:mac

    # Linux
    npm run build:linux
    ```

## 📖 Usage

-   **Generating Emails:** The app automatically generates an email on the first launch. Use the **"New Address"** button in the header to discard the current one and get a fresh address.
-   **Reading Messages:** Click on an email in the sidebar to view its content in the main pane.
-   **Copying OTPs:** If a verification code is found, a blue "OTP DETECTED" banner will appear. Click the code to copy it instantly.
-   **Dark Mode:** Toggle between light and dark themes using the sun/moon icon in the top right.

## 🔒 Security

-   **Sanitization:** All email HTML content is sanitized using `DOMPurify` to prevent XSS attacks.
-   **External Links:** The app uses Electron's `shell.openExternal` to ensure no third-party websites are loaded within the application's process.

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---
*Created with ❤️*
