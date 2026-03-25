import chalk from "chalk";

const promptSchemaQRCode = [
  {
    name: "link",
    description: chalk.yellow.bold("Informe o link que você deseja transformar em QR Code")
  },
  {
    name: "type",
    description: chalk.yellow.bold(
      "Gerar QR Code no (1 - Terminal ou 2 - Normal)"
    ),
    pattern: /^[1-2]+$/,
    message: chalk.red.italic("Opção invalida. Escolha apenas entre 1 e 2"),
    required: true,
  },
];

export default promptSchemaQRCode;
