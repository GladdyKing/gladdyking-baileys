FROM node:22-bookworm-slim

ENV NODE_ENV=production

WORKDIR /app

COPY package.json yarn.lock ./
RUN npm install --omit=dev

COPY . .

CMD ["node", "-e", "import('./index.js').then((m) => console.log('gladdy-baileys ready:', Object.keys(m).length, 'exports')).catch((e) => { console.error(e); process.exit(1); })"]
