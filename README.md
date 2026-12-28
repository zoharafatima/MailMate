# ✉️ MailMate

### Your AI-powered email writing assistant.

MailMate helps you write better emails with less effort. Whether you're applying for an internship, responding to a professional email, or simply improving a draft, MailMate helps you communicate clearly, confidently, and professionally.

---

## 💡 About the Project

Writing a good email isn't always easy. Finding the right words, maintaining a professional tone, and making sure your message is clear can take more time than expected.

**MailMate** is an AI-powered email assistant designed to simplify this process.

It uses Google's Gemini AI to transform rough email drafts into polished messages and help users compose appropriate replies.

The goal is simple: spend less time worrying about how to write an email and more time focusing on what you want to communicate.

## ✨ Features

| Feature | Description |
|---|---|
| 📝 Polish Email | Improve grammar, clarity, sentence structure, and professionalism. |
| 💬 Generate Reply | Create an appropriate response to an incoming email. |
| ✂️ Shorten Email | Make lengthy emails concise while preserving important information. |
| 🎨 Tone Selection | Adjust the writing style to suit your communication needs. |
| ⚡ AI Generation | Generate email content using Google's Gemini API. |

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 14 | Application framework |
| React.js | User interface |
| TypeScript | Type-safe development |
| Tailwind CSS | Styling |
| Node.js | JavaScript runtime |
| Google Gemini API | AI-powered email generation |
| Google Gen AI SDK | Gemini API integration |

## 🏗️ Project Structure

```text
MailMate/
│
├── src/
│   └── app/
│       ├── api/
│       │   └── generate/
│       │       └── route.ts
│       │
│       ├── page.tsx
│       ├── layout.tsx
│       └── globals.css
│
├── public/
│
├── .env.local
├── .gitignore
├── package.json
├── package-lock.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## 🚀 Getting Started

Follow these steps to run MailMate locally.

### 1. Clone the repository

```bash
git clone https://github.com/zoharafatima/MailMate.git
```

### 2. Navigate to the project directory

```bash
cd MailMate
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure the Gemini API

MailMate requires a Gemini API key.

- Get an API key from [Google AI Studio](https://aistudio.google.com/apikey).
- Create a `.env.local` file in the project root.
- Add the following environment variable:

```env
GEMINI_API_KEY=your_gemini_api_key
```

**Important:** Never commit your API key or share your `.env.local` file publicly.

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

You're ready to use MailMate!

## 🔄 How It Works

MailMate follows a simple request-and-response architecture:

```text
       User
        |
        v
  MailMate Interface
        |
        v
   Next.js API Route
        |
        v
    Gemini API
        |
        v
  AI-generated Email
        |
        v
   Display Result
```

The frontend sends the email content, selected action, and preferred tone to a Next.js API route.

The API route processes the request using Google's Gemini model and returns the generated email to the interface.

## 🗺️ Development Roadmap

MailMate is an actively developing project.

- [x] Initial application setup
- [x] Email polishing
- [x] AI-generated replies
- [x] Email shortening
- [x] Tone selection
- [x] Gemini API integration
- [ ] Reliable streaming responses
- [ ] Improved error handling and retry mechanisms
- [ ] Copy-to-clipboard functionality
- [ ] Chrome extension integration
- [ ] Gmail integration

## 🔮 Vision

MailMate aims to become a convenient AI writing companion that makes professional email communication easier and more accessible.

The long-term vision is to bring intelligent email assistance closer to where people actually write and manage their emails.

## 👩‍💻 Author

**Zohara Fathima**

Computer Science Student | Developer

[GitHub](https://github.com/zoharafatima)

---

*Built with curiosity, code, and a little help from AI. 💜*