# Roleta do Prazer - Erotic Roulette Game for Couples

🎰 Um jogo de roleta erótica para casais, com preliminares e posições sexuais.

## Como Jogar

1. Digite o nome do homem e da mulher
2. O homem gira a roleta primeiro
3. Depois a mulher gira
4. Alternam durante as rodadas
5. Começam pelas preliminares e podem mudar para penetração quando quiserem

## Tecnologias

- React
- Vite
- Capacitor (para APK Android)

## Como Rodar Localmente

```bash
npm install
npm run dev
```

## Como Gerar o APK

O APK é gerado automaticamente via GitHub Actions a cada push na main.

Para gerar localmente:

```bash
npm run build
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap add android
npx cap sync android
cd android && ./gradlew assembleDebug
```

## Screenshots

[Adicione screenshots do app aqui]

## Licença

Privado - Apenas para uso pessoal
