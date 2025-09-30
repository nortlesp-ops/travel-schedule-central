
import { GoogleGenAI, Type } from "@google/genai";
import type { RouteOption } from '../types';

// IMPORTANT: This service uses Gemini to generate MOCK data for transport routes
// as a placeholder for a real public transport API.
// Ensure your API_KEY is set in the environment variables.

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const routeSchema = {
    type: Type.ARRAY,
    items: {
        type: Type.OBJECT,
        properties: {
            departureTime: {
                type: Type.STRING,
                description: "The departure time in ISO 8601 format for today's date."
            },
            arrivalTime: {
                type: Type.STRING,
                description: "The arrival time in ISO 8601 format for today's date."
            },
            lineName: {
                type: Type.STRING,
                description: "The name of the train or bus line."
            },
            startStation: {
                type: Type.STRING,
                description: "The name of the starting station."
            },
            endStation: {
                type: Type.STRING,
                description: "The name of the ending station."
            },
            platform: {
                type: Type.STRING,
                description: "The platform number or bus stop identifier, if applicable."
            }
        },
        required: ["departureTime", "arrivalTime", "lineName", "startStation", "endStation"]
    }
};

export const fetchRouteOptions = async (departure: string, destination: string): Promise<RouteOption[]> => {
    if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set.");
    }
    
    try {
        const prompt = `Generate 3 realistic public transport (train or bus) route options for a trip from "${departure}" to "${destination}" in Japan. It is currently ${new Date().toLocaleString('ja-JP')}. Ensure the departure and arrival times are realistic for today. Provide the response as a JSON array.`;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: routeSchema,
            },
        });

        const jsonString = response.text.trim();
        const routes = JSON.parse(jsonString);
        
        if (!Array.isArray(routes)) {
            throw new Error("Invalid response format from API.");
        }
        
        return routes as RouteOption[];

    } catch (error) {
        console.error("Error fetching route options from Gemini API:", error);
        throw new Error("Failed to generate route suggestions. Please check the console for details.");
    }
};
