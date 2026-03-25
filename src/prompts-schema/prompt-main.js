import chalk from "chalk";

const promptSchemaMain = [
  {
    name: "select",
    description:
      chalk.yellow.bold("Escolha uma opção:\n1 - Gerar QR Code\n2 - PASSWORD"),
    pattern: /^[1-2]+$/,
    message: chalk.red.italic("Opção invalida. Escolha apenas entre 1 e 2:"),
    required: true,
  },
];


export default promptSchemaMain;