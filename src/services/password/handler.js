import permittedCharacters from "./utils/permitted-characters.js";

async function handler() {
  let charaters = [];
  let password = "";

  const passwordLength = process.env.PASSWORD_LENGTH;
  charaters = await permittedCharacters();

  for (let i = 0; i < passwordLength; i++) {
    const index = Math.floor(Math.random() * charaters.length);
    password += charaters[index];
  }

  return password;
}

export default handler;
