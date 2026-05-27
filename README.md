# Quiz Builder

Full-stack web application for creating and taking quizzes.

## Tech Stack

| Layer    | Technology                        |
|----------|-----------------------------------|
| Backend  | Node.js + Express + TypeScript    |
| ORM      | Prisma                            |
| Database | PostgreSQL                        |
| Frontend | Next.js 14 + React + TypeScript   |
| Styling  | Tailwind CSS                      |
| Forms    | React Hook Form + Zod             |
| Linting  | ESLint + Prettier                 |

---

## Project Structure

```
quiz-builder/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma           # Models: Quiz, Question, Option; enum: BOOLEAN|INPUT|CHECKBOX
│   │   └── seed.ts                 # Sample quiz seed script
│   └── src/
│       ├── index.ts                # Express app entry point
│       ├── types/index.ts          # DTOs
│       ├── routes/quiz.routes.ts
│       ├── controllers/quiz.controller.ts
│       ├── services/quiz.service.ts
│       └── middleware/error.middleware.ts
└── frontend/
    ├── pages/
    │   ├── create.tsx              # /create — quiz creation form
    │   └── quizzes/
    │       ├── index.tsx           # /quizzes — quiz list
    │       ├── [id].tsx            # /quizzes/:id — quiz detail (read-only)
    │       └── [id]/
    │           └── take.tsx        # /quizzes/:id/take — take quiz
    ├── components/
    │   ├── Layout.tsx
    │   ├── QuizCard.tsx
    │   ├── QuestionField.tsx
    │   ├── DeletePopUp.tsx
    │   └── ui/Button.tsx
    ├── lib/schema.ts               # Zod validation schemas
    ├── services/api.ts             # API client
    └── types/index.ts
```

---

## API Endpoints

| Method   | URL             | Description                              |
|----------|-----------------|------------------------------------------|
| `GET`    | `/quizzes`      | List all quizzes (title + question count)|
| `POST`   | `/quizzes`      | Create a new quiz                        |
| `GET`    | `/quizzes/:id`  | Full quiz details with questions         |
| `DELETE` | `/quizzes/:id`  | Delete a quiz                            |

---

## Setup & Running

### Prerequisites

- Node.js 18+
- PostgreSQL (running locally or via pgAdmin)

---

### 1. Database

1. Open pgAdmin → right-click **Databases** → **Create > Database**
2. Name: `quizbuilder`
3. Note your connection details (host, port, user, password)

---

### 2. Backend

```bash
cd backend

# 1. Create environment file
cp .env.example .env
# Edit .env — set your PostgreSQL credentials:
# DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/quizbuilder"

# 2. Install dependencies
npm install

# 3. Generate Prisma client
npx prisma generate

# 4. Run database migration (creates all tables)
npx prisma migrate dev --name init

# 5. Start the dev server → http://localhost:4000
npm run dev
```

**Optional — seed a sample quiz:**
```bash
npm run prisma:seed
```

---

### 3. Frontend

```bash
cd frontend

# 1. Create environment file
cp .env.local.example .env.local

# 2. Install dependencies
npm install

# 3. Start the dev server → http://localhost:3000
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — redirects to `/quizzes`.

---

## Pages

| URL                  | Description                              |
|----------------------|------------------------------------------|
| `/quizzes`           | List of all quizzes with delete option   |
| `/create`            | Create a new quiz                        |
| `/quizzes/:id`       | Quiz details (read-only, all questions)  |
| `/quizzes/:id/take`  | Take the quiz and see your score         |

---

## Question Types

| Type         | Description                                        |
|--------------|----------------------------------------------------|
| **Boolean**  | True / False — select the correct answer           |
| **Input**    | Short text answer (free-form)                      |
| **Checkbox** | Multiple choice with one or more correct answers   |

---

## Creating a Sample Quiz

1. Go to `/create`
2. Enter a title, e.g. *"JavaScript Basics"*
3. Click **+ Add Question**
4. Select type **Boolean**, enter *"Is JavaScript single-threaded?"*, choose **True**
5. Add another question — type **Checkbox**, enter *"Which are JS data types?"*
   - Add options: `string` ✓, `number` ✓, `pointer` ✗
6. Click **Create Quiz** — redirected to `/quizzes`
7. Click the card to take the quiz, or **View details →** to inspect it

---

## Linting & Formatting

```bash
# In backend/ or frontend/
npm run lint
npm run format
```

---

## Uploading to GitHub

### 1. Create a repository on GitHub

Go to [github.com/new](https://github.com/new), create a new **empty** repository (no README, no .gitignore).

### 2. Initialize git locally

Run these commands from the `quiz-builder/` folder:

```bash
# Navigate to the project root
cd quiz-builder

# Initialize git
git init

# Stage all files (node_modules and .env are excluded by .gitignore)
git add .

# Verify what will be committed — make sure .env is NOT listed
git status

# Create first commit
git commit -m "Initial commit: Quiz Builder full-stack app"

# Set main branch
git branch -M main

# Add your GitHub repository as remote (replace with your URL)
git remote add origin https://github.com/YOUR_USERNAME/quiz-builder.git

# Push to GitHub
git push -u origin main
```

### 3. Verify on GitHub

Check that these files are **NOT** in the repository:
- `backend/.env` — contains your real database password
- `frontend/.env.local` — contains API URL
- `node_modules/` — dependencies (installed via `npm install`)

These files should be **present**:
- `backend/.env.example` — template with placeholder values
- `frontend/.env.local.example`
- All source files in `src/`, `pages/`, `components/`
