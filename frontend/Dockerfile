# Base Stage
FROM node:22-alpine AS base 
# pake image node alpine versi 22 sebagai base 
WORKDIR /app
# folder /app menjadi workdir 
COPY package*.json ./
# copy semua file yang dimulai dengan package dan diakhiri dengan .json contoh: package.json package-lock.json ke /app atau workdir

# Dev Stage
FROM base AS dev
# pake image base sebagai dev
ENV NODE_ENV=development
# setting env jadi development mode 
RUN npm install
# jalankan perintah npm install
COPY . .
# copy semua folder dari local ke container 
EXPOSE 3000
# buka port 3000
CMD ["npm", "run", "dev"]
# jalankan perintah npm run dev

# Builder Stage
FROM base AS build
# pake image base sebagai build
ENV NODE_ENV=production
# ubah env jadi production
RUN npm install
# jalankan perintah npm install
COPY . .
# copy semua folder dari local ke container
RUN npm run build
# jalankan perintah npm run build 

# Prod Stage
FROM node:22-alpine AS prod
# pake image node versi 22-alpine
WORKDIR /app
# set working directory menjadi /app
ENV NODE_ENV=production
# ubah env menjadi production

RUN addgroup --system --gid 1001 nodejs
# buat group dengan gid 1001 dan nama nodejs 
RUN adduser --system --uid 1001 nextjs
# buat user dengan uid 1001 dan nama nextjs

COPY --from=build /app/public ./public
# copy folder app/public dari base build ke base prod 
COPY --from=build --chown=nextjs:nodejs /app/.next/standalone ./
# ubah owner dari folder /app/.next/standalone menjadi nextjs:nodejs
COPY --from=build --chown=nextjs:nodejs /app/.next/static ./.next/static
# ubah owner dari folder /app/.next/static ./.next/static menjadi nextjs:nodejs

USER nextjs
#gunakan user nextjs
EXPOSE 3000
# buka port 3000
CMD ["node", "server.js"] 
# jalankan perintah node server.js