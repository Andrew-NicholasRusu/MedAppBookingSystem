# 🏥 MedAppBookingSystem

![Java](https://img.shields.io/badge/Java-17-orange?logo=openjdk)
![TypeScript](https://img.shields.io/badge/TypeScript-blue?logo=typescript&logoColor=white)
![SQL](https://img.shields.io/badge/SQL-MySQL-informational?logo=mysql&logoColor=white)

A web application for booking medical appointments, built as the final
project for Java Web Development (420N34LA, Fall 2026).

## ✨ Features
- Register and log in as a patient / doctor / admin
- Browse available doctors and time slots
- Book, reschedule, and cancel appointments
- *(add your real features here)*

## 🛠️ Tech Stack
| Layer     | Technology                         |
|-----------|------------------------------------|
| Frontend  | TypeScript, *(React / Angular / etc.)* |
| Backend   | Java *(Spring Boot / Servlets / etc.)* |
| Database  | SQL *(MySQL / PostgreSQL / etc.)*  |
| Build     | *(Maven / Gradle / npm)*           |

## 📋 Prerequisites
- JDK 17+ (`java -version`)
- Node.js 18+ and npm (`node -v`)
- MySQL 8+ *(or your DB)*
- Git

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/Andrew-NicholasRusu/MedAppBookingSystem.git
cd MedAppBookingSystem
```

### 2. Set up the database
```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed.sql   # optional sample data
```
Then update the credentials in `src/main/resources/application.properties`
*(or wherever your config lives)*:
```properties
db.url=jdbc:mysql://localhost:3306/medapp
db.username=your_username
db.password=your_password
```

### 3. Run the backend
```bash
cd backend
./mvnw spring-boot:run
```
The API runs at `http://localhost:8080`.

### 4. Run the frontend
```bash
cd frontend
npm install
npm run dev
```
The app runs at `http://localhost:3000`.

## 🔑 Demo Accounts
| Role    | Username | Password |
|---------|----------|----------|
| Patient | patient1 | password |
| Doctor  | doctor1  | password |

## 📁 Project Structure
```
MedAppBookingSystem/
├── backend/      # Java source code
├── frontend/     # TypeScript source code
├── database/     # SQL schema and seed files
└── README.md
```

## 📸 Screenshots
![Login page](docs/login.png)
![Booking page](docs/booking.png)

## 👥 Team
- Andrew-Nicholas Rusu
- Mathias Lynch
- Luca Szilvassy Rosas

**Instructor:** Reza Mirsalari
**Course:** Java Web Development (420N34LA), Fall 2026
