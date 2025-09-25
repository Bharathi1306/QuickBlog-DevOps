FROM node:18
WORKDIR /app
COPY server.js .
RUN npm install express
EXPOSE 9090
CMD ["node", "server.js"]

