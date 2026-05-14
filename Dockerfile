FROM node:22-alpine

# Cài đặt các công cụ cần thiết nếu có module native
RUN apk add --no-cache python3 make g++

WORKDIR /app

# Sao chép các tệp định nghĩa gói
COPY package*.json ./

# Cài đặt các phụ thuộc
RUN npm install

# Sao chép toàn bộ mã nguồn
COPY . .

# Biên dịch mã nguồn TypeScript sang JavaScript
RUN npm run build

EXPOSE 3000

# Lệnh khởi chạy mặc định cho môi trường production
CMD ["npm", "start"]
