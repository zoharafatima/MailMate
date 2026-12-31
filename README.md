# MailMate ✉️

### Your AI-powered assistant for better email communication.

MailMate helps you write clear, professional, and effective emails with the assistance of AI. Whether you're polishing an existing email, replying to a message, or making your writing more concise, MailMate makes the process faster and easier.

## ✨ Features

- **Polish Email** – Improve grammar, clarity, and professionalism while preserving the original meaning.
- **Generate Reply** – Create thoughtful and appropriate replies to incoming emails.
- **Shorten Email** – Make lengthy emails concise without losing important information.
- **Tone Selection** – Customize the tone of your generated emails.
- **AI-Powered Generation** – Uses OpenRouter to generate email content.
- **Streaming Responses** – Displays generated content as it becomes available.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 14 | React framework |
| React 18 | User interface |
| TypeScript | Type-safe development |
| Tailwind CSS | Styling |
| OpenRouter API | AI-powered email generation |
| Node.js | JavaScript runtime |

## ⚙️ Getting Started

Follow these steps to run MailMate locally.

### 1. Clone the repository

```bash
git clone https://github.com/zoharafatima/MailMate.git
cd MailMate
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root and add your OpenRouter API key:

```env
OPENROUTER_API_KEY=your_openrouter_api_key
```

You can obtain an API key from [OpenRouter](https://openrouter.ai/).

**Important:** Never share your API key or commit `.env.local` to GitHub.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to use MailMate.

## 🔑 AI Integration

MailMate uses the OpenRouter API with its `openrouter/free` model router.

The free router selects from available free models, allowing MailMate to generate email content without requiring a paid model. Model availability and usage limits may vary.

## 📌 Project Status

MailMate currently supports three core email-generation actions:

- Polish
- Reply
- Shorten

The AI integration is functional, and all three actions have been tested successfully.

## 🚀 Future Improvements

- Improve the user experience and interface.
- Add email templates for common situations.
- Introduce additional writing styles and customization options.
- Improve error handling and loading states.
- Explore additional productivity features.

## 👩‍💻 Author

**Zohara Fathima**

GitHub: [@zoharafatima](https://github.com/zoharafatima)

---

*MailMate – Making professional communication simpler, one email at a time.*