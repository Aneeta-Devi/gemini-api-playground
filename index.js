
import { GoogleGenAI } from "@google/genai";
 const ai = new GoogleGenAI({apiKey:"your api-key "});

// const interaction = await ai.interactions.create({
//   model: "gemini-3.5-flash-lite",
//   // input: "Aaj ka ctet ka exam kaisa tha ",
//   contents:[
//     {
//       role: "user",
//       parts:[{text:"what is my name"}]
//     },
//     {
//      role:"model",
//      parts:[{text:"As an AI language model, I don't have access to personal data ."}]
//     },
//     {
//       role: "user",
//       parts:[{text:"my name is Aneeta"}]
//     },
//     {
//       role:"model",
//       parts:[{text:"what is my name and what i do for living"}]
//     },
//   ]
// });

// console.log(interaction.output_text);


const interaction = await ai.interactions.create({
  model: "gemini-3.5-flash-lite",

  input: [
    {
      type: "user_input",
      content: [
        { type: "text", text: "What is my name?" }
      ]
    },
    {
      type: "model_output",
      content: [
        { type: "text", text: "I don't know your name yet." }
      ]
    },
    {
      type: "user_input",
      content: [
        { type: "text", text: "My name is Aneeta." }
      ]
    },
    {
      type: "user_input",
      content: [
        { type: "text", text: "What is my name? and what do i do for living?" }
      ]
    },
    {
      type:"user_input",
      content:[
        {type:"text", text:"what is current date"}
      ]
    },
  ]
});

console.log(interaction.output_text);
