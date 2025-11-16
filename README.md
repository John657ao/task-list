# Task List App - Project Overview

Your first web project! A responsive task management app that lets users add, delete, and check off tasks.

Author: John M. J

## 📁 Project Files

| File | Purpose |
|------|---------|
| **index.html** | Main page structure — contains the task input box, Add button, and task list area |
| **style.css** | Styling — makes the app look nice (colors, layout, responsive design) |
| **script.js** | Functionality — handles adding, deleting, and checking off tasks |
| **codeswing.json** | CodeSwing configuration — tells CodeSwing to load style.css and script.js |
| **backup.ps1** | Backup script — creates a timestamped ZIP of your project (run to save your work) |
| **style_restored.css** | Alternative stylesheet (original visual layout) |

## 🚀 Features

- ✅ **Add tasks** — Type in the input box and click "Add" or press Enter
- ✅ **Check off tasks** — Click the checkbox to mark tasks complete (strikethrough)
- ✅ **Delete tasks** — Click the trash icon to remove a task
- ✅ **Responsive** — Works on desktop, tablet, and mobile devices
- ✅ **Real-time search** — Filter tasks as you type

## 📱 How to Use

1. Open `index.html` in your browser (or use CodeSwing preview in VS Code)
2. Type a task name in the input box
3. Click "Add" or press Enter to create the task
4. Click the checkbox to mark complete (text will cross out)
5. Click the trash icon to delete a task

## 🔧 How It Works

**HTML (`index.html`):**
- Defines the page structure with input, button, and task list container
- Links to `style.css` and `script.js`

**CSS (`style.css`):**
- Colors: blue header, white cards, gray text
- Layout: centered container, flexbox for task rows
- Responsive: stacks nicely on small screens

**JavaScript (`script.js`):**
- Gets user input from the input box
- Creates new task elements and adds them to the page
- Attaches click handlers for delete and checkbox functions
- Updates task styling when marked complete

## 💾 Backup & Save

**Create a timestamped backup:**
```powershell
& ".\backup.ps1"
```
This creates a ZIP file in `C:\Users\DELL\Desktop\backups\` with all your code.

**Or one-line backup command:**
```powershell
$src = "C:\Users\DELL\Desktop\app\New folder\task list"; $dstFolder = "C:\Users\DELL\Desktop\backups"; $ts = (Get-Date).ToString('yyyyMMdd-HHmmss'); $zip = Join-Path $dstFolder "task-list-$ts.zip"; New-Item -ItemType Directory -Path $dstFolder -Force | Out-Null; Compress-Archive -Path "$src\*" -DestinationPath $zip -Force; Invoke-Item $dstFolder
```

## 🎯 Next Steps

- Add a backend (save tasks to a database)
- Add user accounts (login to save tasks per user)
- Add categories or priority levels
- Use localStorage to persist tasks across page reloads
- Deploy to a web server (Netlify, Vercel, GitHub Pages)

## 📚 Tech Stack

- **HTML5** — semantic markup
- **CSS3** — flexbox, media queries, variables
- **Vanilla JavaScript** — DOM manipulation, event listeners

**No frameworks or libraries used** — pure vanilla web technologies!

---

**Created:** November 2025  
**Status:** ✅ Functional and backed up  
**Last Updated:** November 15, 2025
