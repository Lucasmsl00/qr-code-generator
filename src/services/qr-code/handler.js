import chalk from "chalk";
import qr from "qrcode-terminal";

async function handler(err, result) {
  if (err) {
    console.log(chalk.red.italic("Error on aplication"));
    return;
  }

  const isSmall = result.type == 1;
  qr.generate(result.link, { small: isSmall }, (qrcode) => {
    console.log(chalk.greenBright.bold(`\nOpção escolhida de QR Code: ${result.type}`));
    console.log(chalk.greenBright.bold("QR Code gerado com sucesso\n"));
    console.log(qrcode);
  });
}

export default handler;