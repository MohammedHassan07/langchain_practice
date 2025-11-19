import { ChatGoogleGenerativeAI } from '@langchain/google-genai'
import { SystemMessage, HumanMessage, AIMessage } from 'langchain'
import dotenv from "dotenv";
import readline from "readline";
dotenv.config()

function ask(question) {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });

    return new Promise((resolve) =>
        rl.question(question, (answer) => {
            rl.close();
            resolve(answer);
        })
    );
}

const model = new ChatGoogleGenerativeAI({
    model: 'gemini-2.5-flash-lite',
    apiKey: process.env.GOOGLE_API_KEY
})

const messages = [new SystemMessage('You are a senior TypeScript developer with expertise in web frameworks.Always provide code examples and explain your reasoning.Be concise but thorough in your explanations.')]

while (true) {

    const user = await ask('Enter your prompt: ')
    if (user === 'exit') {
        break
    }

    messages.push(new HumanMessage(user).content)

    const response = await model.invoke(messages)

    messages.push(new AIMessage(response.content).content)

    console.log(response.content)
}
console.log(messages)