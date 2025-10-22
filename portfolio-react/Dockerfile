### Multi-stage Dockerfile: build the Vite React app then serve with nginx and proxy /api to backend
FROM node:20-alpine AS build
WORKDIR /app

# Install dependencies
COPY package.json ./
RUN npm install

# Copy source code
COPY . .

# Install additional dependencies and build
RUN npm install -D @babel/core @babel/plugin-transform-react-jsx @babel/plugin-syntax-jsx && \
    npm run build

FROM nginx:stable-alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
