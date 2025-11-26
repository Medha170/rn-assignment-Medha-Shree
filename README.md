# React Native Assignment A: Simple To-Do List

This is a simple To-Do List application built with React Native and Expo. It allows users to add tasks, toggle them as completed, and delete them. The app also features local data persistence, so tasks remain saved even after the app is closed.

## 📱 Features

* **Add Task:** Users can input text and add new items to the list.
* **Toggle Completion:** Tap on a task to mark it as done (strikethrough style).
* **Delete Task:** Tap "Delete" to remove a task from the list.
* **Persistence (Stretch Goal):** Uses `AsyncStorage` to save tasks locally on the device.

## 🛠 Tech Stack

* **Framework:** React Native (Expo Managed Workflow)
* **Routing:** Expo Router
* **Storage:** `@react-native-async-storage/async-storage`

## 🚀 How to Run the App

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/Medha170/rn-assignment-Medha-Shree.git](https://github.com/Medha170/rn-assignment-Medha-Shree.git)
    cd rn-assignment-Medha-Shree
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Start the server:**
    ```bash
    npx expo start
    ```

4.  **Run on device/emulator:**
    * **Android:** Press `a` in the terminal (requires Android Studio emulator or connected device).
    * **iOS:** Press `i` in the terminal (requires Xcode, Mac only).
    * **Physical Device:** Download the "Expo Go" app and scan the QR code displayed in the terminal.

## 📂 Folder Structure

```text
/app
  ├── index.tsx          # Main Entry Route
  ├── _layout.tsx        # Layout configuration
  ├── /screens
  │    └── Home.tsx      # Main Application Logic & UI
  └── /components
       └── TaskItem.tsx  # Individual Task Component
````

## 📦 Dependencies

  * `expo`: \~54.0.25 
  * `react`: 19.1.0
  * `react-native`: 0.81.5
  * `@react-native-async-storage/async-storage`: Latest
  * `react-native-safe-area-context`: Latest

<!-- end list -->
