import { ChatGoogleGenerativeAI } from '@langchain/google-genai'
import { ChatPromptTemplate } from '@langchain/core/prompts'
import dotenv from "dotenv";
dotenv.config()

const prompt = ChatPromptTemplate.fromMessages([
    ['system', 'You are a helpful chatbot'],
    ['human', 'Tell me a joke about {topic}']
])

const model = new ChatGoogleGenerativeAI({
    model: 'gemini-2.5-flash-lite',
    apiKey: process.env.GOOGLE_API_KEY,
    temperature: 1.7
})

const chain = prompt.pipe(model)

const response = await chain.invoke({topic: 'js'})
console.log(response.content)