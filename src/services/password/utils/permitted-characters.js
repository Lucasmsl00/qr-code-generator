async function permittedCharacters() {
  let permitted = [];

  if (process.env.UPPER_LETTERS == "true") permitted.push(..."ABCDEFGHIJKLMNOPQRSTUVWXYZ");
  if (process.env.LOWER_LETTERS == "true") permitted.push(..."abcdefghijklmnopqrstuvwxyz");
  if (process.env.NUMBERS == "true") permitted.push(..."0123456789");
  if (process.env.SPECIALS_LETTERS == "true") permitted.push(..."!?@#$%&*-_");

  return permitted;

}

export default permittedCharacters;