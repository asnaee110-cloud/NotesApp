# 📝 NoteNest – Smart Note Taking App

NoteNest is a note-taking application built with React. It allows users to create, manage, organize, and search their notes with a simple and user-friendly interface.

## 🚀 Features

- Create new notes
- Edit and delete notes
- Pin important notes
- Archive and unarchive notes
- Choose different note colors
- Search notes
- Sort notes
- Persistent data storage using JSON Server
- API integration using Axios
- State management using React Context API
- Toast notifications for actions

## 🛠️ Technologies Used

- React
- JavaScript
- Tailwind CSS
- Axios
- JSON Server
- React Context API
- React Hot Toast
- HTML
- CSS

## 📂 Project Structure

```text
NoteNest/
├── src/
│   ├── api/
│   │   └── axios.js
│   ├── Components/
│   │   ├── ColorPicker.jsx
│   │   ├── Header.jsx
│   │   ├── NoteCard.jsx
│   │   ├── NoteCreation.jsx
│   │   ├── NoteList.jsx
│   │   └── SearchBar.jsx
│   ├── Context/
│   │   └── NotesContext.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── db.json
├── package.json
└── index.html
```

## ⚙️ Installation and Setup

1. Clone or download this repository.

2. Install dependencies:

```bash
npm install
```

3. Start JSON Server in the first terminal:

```bash
npm run server
```

4. Start the React development server in a second terminal:

```bash
npm run dev
```

5. Open the local URL displayed in your terminal.

## 🔗 API

JSON Server provides the notes API:

```text
http://localhost:3000/notes
```

## 💡 What I Learned

Through this project, I practiced:

- Managing application state using Context API
- Performing CRUD operations
- Integrating REST APIs using Axios
- Using JSON Server as a backend
- Organizing React components
- Managing and displaying dynamic data

