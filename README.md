Here is the full `README.md` content for your scoreboard API project. You can copy and paste this into a `README.md` file in your project root:

---

```markdown
# 🔢 Live Scoreboard API

This is a simple live scoreboard application built with **Node.js**, **Express**, **TypeScript**, **Socket.IO**, and **Prisma** (PostgreSQL). It allows users to update their scores and broadcasts the top 10 leaderboard in real-time.

## 🚀 Features

- Submit user score via secure API endpoint (user ID required)
- Real-time scoreboard updates using WebSocket (Socket.IO)
- Top 10 leaderboard displayed on the frontend
- Simple HTML UI for demonstration
- PostgreSQL + Prisma for database management

---

## 🏗️ Project Structure

```

├── prisma/
│   └── schema.prisma       # Prisma schema definition
│   └── seed.ts             # Seeds database with mock users
├── public/
│   └── index.html          # Frontend HTML page (scoreboard + button)
├── src/
│   ├── index.ts            # Entry point (Express + Socket.IO)
│   └── routes/
│       └── score.ts        # Score-related API endpoints
├── .env                    # Database connection string
├── package.json
├── tsconfig.json
└── README.md

````

---

## 🧪 Technologies Used

- Node.js + Express
- TypeScript
- Prisma ORM
- PostgreSQL
- Socket.IO
- Faker (for seeding fake users)

---

## ⚙️ Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/your-username/scoreboard-api.git
cd scoreboard-api
````

### 2. Install dependencies

```bash
npm install
```

### 3. Create `.env` file

Create a file named `.env` in the root directory with the following content:

```
DATABASE_URL="postgresql://postgres:akahuy12@localhost:5432/scoreboard_db"
```

Make sure your PostgreSQL server is running and the database `scoreboard_db` exists.

You can create the database using:

```bash
createdb -U postgres scoreboard_db
```

### 4. Set up the database

Generate the Prisma client and apply the schema:

```bash
npx prisma generate
npx prisma migrate dev --name init
```

### 5. Seed the database

Seed the database with 20 users with random scores:

```bash
npx tsx prisma/seed.ts
```

### 6. Start the server

```bash
npm run dev
```

The server should now be running at `http://localhost:3000`.

---

## 💻 Testing the App

### Frontend (UI)

Visit [http://localhost:3000](http://localhost:3000) to view the scoreboard and press the button to increase a user’s score.

### API

* `POST /api/score/update`
  Body:

  ```json
  {
    "userId": "your-user-id"
  }
  ```

* `GET /api/score/top10`
  Returns top 10 users sorted by score.

---

## 🧼 Scripts

* `npm run dev`: Run development server with nodemon + tsx
* `npx prisma studio`: Open Prisma Studio to view/edit data

---

## 📝 License

MIT

```

---

Let me know if you'd like a downloadable version or if you'd like help publishing this to GitHub.
```
