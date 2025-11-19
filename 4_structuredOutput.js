import * as z from "zod";
import { ChatGoogleGenerativeAI } from '@langchain/google-genai'
import { ChatPromptTemplate } from '@langchain/core/prompts'
import dotenv from 'dotenv'
dotenv.config()

const model = new ChatGoogleGenerativeAI({
    model: "gemini-2.5-flash-lite",
    apiKey: process.env.GOOGLE_API_KEY
})

const prompt = ChatPromptTemplate.fromMessages([
    ['system', 'You have a good taste in movies and know everything about hollywood movis'],
    ['human', 'Give me the info about {movie}']
])

const Movie = z.object({
    title: z.string().describe("The title of the movie"),
    year: z.number().describe("The year the movie was released"),
    director: z.string().describe("The director of the movie"),
    rating: z.number().describe("The movie's rating out of 10"),
    cast: z.array(
        z.object({
            actorName: z.string().describe("Name of the actor"),
            characterName: z.string().describe("Character played by the actor")
        })
    ).describe("List of cast members with their character names")
});

const validatedModel = model.withStructuredOutput(Movie);
const chain = prompt.pipe(validatedModel);

const response = await chain.invoke({
    movie: "Harry Potter Azkaban"
});
console.log(response)
