import prompt from "prompt";
import promptSchemaQRCode from "../../prompts-schema/prompt-qrcode.js";
import handler from "./handler.js";

async function createQRCode() {
  prompt.get(promptSchemaQRCode, handler);

  prompt.start();
}

export default createQRCode;
