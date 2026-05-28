# Hey there! Welcome to my Node.js Backend API 👋

This is a simple, lightweight backend API that I built using **Node.js** and **Express**. It connects to a **MongoDB** database to store and manage data. 

I even threw in a nice, dark-themed dashboard that you can open right in your browser to see the API in action! No need to mess around with Postman just to test things out.

## What does it do?

Basically, it's a foundation for any app that needs to save and fetch data. Right now, it manages a simple list of "items". 

- **Want to see what's in the database?** It handles that.
- **Want to add a new item?** It does that too, and it makes sure you don't save blank titles or descriptions.
- **Want to look up one specific item?** Yep, got that covered.

## The Tech Stack (What's under the hood)

- **The Server:** Node.js running Express
- **The Database:** MongoDB (specifically MongoDB Atlas for cloud hosting) and Mongoose to keep the data organized
- **The Dashboard:** Just good old-fashioned HTML, CSS, and Vanilla JavaScript. 

## 📂 Project Structure

Here's how the files are organized in this project:

```text
📁 project-2
├── 📁 models
│   └── 📄 Item.js        # Defines the MongoDB data structure for an item
├── 📁 public
│   └── 📄 index.html     # The visual dashboard you see in your browser
├── 📁 routes
│   └── 📄 items.js       # The API endpoints (GET and POST routes)
├── 📄 .env               # (You create this) Secret environment variables
├── 📄 .gitignore         # Tells Git what NOT to upload to GitHub
├── 📄 package.json       # Lists all the node dependencies and scripts
├── 📄 README.md          # The file you are reading right now!
├── 📄 server.js          # The main entry point that starts the app
└── 📄 test.js            # A little script I used to test the API early on
```

## How to run this on your own machine

If you want to pull this down and play with it, it's pretty straightforward:

1. Make sure you have Node.js installed.
2. Clone this folder to your computer.
3. Open your terminal in the folder and type:
   ```bash
   npm install
   ```
   *This downloads all the necessary background packages.*

4. **The secret key:** You'll need your own database. Create a file called `.env` in the main folder and add your port and MongoDB connection string like this:
   ```env
   PORT=5000
   MONGODB_URI=paste_your_mongodb_atlas_connection_string_here
   ```
   *(Don't forget to whitelist your IP address in your MongoDB Atlas settings!)*

5. **Fire it up!** Run this command:
   ```bash
   npm start
   ```

Now just open **http://localhost:5000** in your web browser, and you'll see the dashboard where you can start adding items to your database!

## The API Endpoints (For the nerds)

If you're connecting this to your own frontend app, here are the routes you can hit:

- **GET** `/api/items` - Grabs everything in the database.
- **POST** `/api/items` - Creates a new item. Just send a JSON body with a `title` and `description`.
- **GET** `/api/items/:id` - Grabs one specific item using its unique ID.

---
*Thanks for checking out my project!* 🚀
