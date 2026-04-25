import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";
const pdf = require("pdf-parse/lib/pdf-parse.js");

export async function GET() {
  return NextResponse.json({ message: "API is working ✅" });
}

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const text = formData.get("message") as string;
    const file = formData.get("file") as File | null;
    const task = formData.get("task") as string;

    let message = text || "";

    if (file) {
      const buffer = Buffer.from(await file.arrayBuffer());
      const data = await pdf(buffer);
      message = data.text;
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

    const model = genAI.getGenerativeModel({
      model: "gemini-3-flash-preview",
    });

    let prompt = "";

    if (task === "class-planner") {
      prompt = `
You are NextStepAI, an academic class planning assistant for Southeastern Louisiana University students.

The student is a Computer Science major.

The student may provide:
- completed classes
- classes they are currently taking
- concentration interest
- curriculum sheet text

Based on the student's input, suggest realistic next semester classes.

Return the answer in this exact format:

Next Semester Classes:
- Suggest 3 to 5 classes.

Why These Classes:
- Explain briefly why each class makes sense.

Missing Requirements:
- List important requirements the student still needs.

Advisor Note:
- Remind the student to confirm with their academic advisor.

Keep it simple, practical, and student-friendly.

Student input:
${message}
`;
    } else {
      prompt = `
You are NextStepAI, a friendly career mentor.

The user may paste a resume, career question, or interests.

Analyze the input and return the answer in this exact format:

Career Matches:
- Give 3 best career options.

Why These Fit:
- Explain based on the user's skills/interests.

Skill Gaps:
- List skills they should learn.

30-Day Roadmap:
Week 1:
Week 2:
Week 3:
Week 4:

Starter Project:
- Suggest one simple beginner-friendly project.

Keep it simple, practical, and encouraging.

User input:
${message}
`;
    }

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const reply = response.text();

    return NextResponse.json({ reply });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}