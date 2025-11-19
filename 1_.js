import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import dotenv from "dotenv";
dotenv.config()

try {

    const model = new ChatGoogleGenerativeAI({
        model: "gemini-2.5-flash-lite",
        apiKey: process.env.GOOGLE_API_KEY
    })

    const response = await model.invoke("Hi! how are you ?");
    console.log(response.content)

} catch (error) {
    console.log(error)
}