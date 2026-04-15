import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: "",
});
// const models = await ai.models.list();
// console.log(models);

// simple function
export async function run(prompt) {
  try {
    const response = await ai.models.generateContent({
      model: "models/gemini-2.5-flash", // latest fast model
      contents: `Answer in max 20 words:   ${prompt}`,
    });

    return response.text || "No response";
  } catch (error) {
    console.error("Gemini Error:", error.message);
    return "Error occurred";
  }
}
export default run;
