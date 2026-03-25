# 📱 QR Code & Password Generator Kit

![Node.js](https://img.shields.io/badge/Node.js-18+-green)
![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)
![License](https://img.shields.io/badge/license-MIT-blue)

Este projeto é um utilitário de linha de comando (CLI) desenvolvido em **Node.js**, focado na geração de **QR Codes** e criação de **senhas seguras**, aplicando boas práticas de arquitetura e organização de código.

---

## 📸 Preview

```bash
> Escolha uma opção:
1 - Gerar QR Code
2 - Gerar senha segura

✔ Opção selecionada: 1
✔ QR Code gerado com sucesso!
```

---

## 🚀 Funcionalidades

* Gerar QR Code diretamente no terminal  
* Criar senhas aleatórias e seguras  
* Configuração via variáveis de ambiente (`.env`)  
* Interface interativa via terminal  
* Personalização de critérios de senha (letras, números e símbolos)  

---

## 🧠 Conceitos aplicados

* Modularização com ES Modules (`import/export`)  
* Arquitetura orientada a serviços  
* Validação de inputs com Regex  
* Separação de responsabilidades (prompts vs lógica)  
* Uso de variáveis de ambiente (`.env`)  

---

## 📂 Estrutura do Projeto

```bash
📁 project
├── src
│   ├── prompts-schema
│   │   ├── prompt-main.js
│   │   └── prompt-qrcode.js
│   ├── services
│   │   ├── password
│   │   │   ├── utils
│   │   │   │   └── permitted-characters.js
│   │   │   ├── create.js
│   │   │   └── handler.js
│   │   └── qr-code
│   │       ├── create.js
│   │       └── handler.js
│   └── index.js
├── .env-example
├── package-lock.json
├── package.json
└── readme.md
```

---

## ▶️ Como rodar o projeto

1. Instale as dependências:

```bash
npm install
```

2. Renomeie o arquivo de ambiente:

```bash
.env-example → .env
```

3. Execute a aplicação:

```bash
npm run start
```

---

## 📌 Melhorias futuras

* [ ] Exportar QR Code como imagem (.png, .jpg)  
* [ ] Suporte a múltiplos idiomas  
* [ ] Histórico de senhas geradas (criptografado)  
* [ ] Interface web (frontend)  

---

## 👨‍💻 Autor

Desenvolvido por **Lucas Lima**

---

## 📄 Licença

Este projeto está sob a licença MIT.
