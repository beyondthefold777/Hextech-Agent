import { ask } from "./ai";

const reply = await ask(
  "Write a one-sentence opener for an email to a roofer in Tampa who has no website."
);
console.log(reply);