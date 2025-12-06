# Credit Conveyor Backend

Backend system for FastBank Credit Conveyor Dashboard.  
Includes: PostgreSQL, Sequelize ORM, Excel-based seeding, analytics engine, KPI tracking and stage duration computation.

---

## 🚀 Installation

### 1. Install dependencies
```bash
npm install
```

### 2. Create `.env` file
```
NODE_ENV=production
PORT=5421
DB_URL='postgres://postgres:1597@localhost:5432/FastBank'


### 3. Create database
```bash
createdb credit_conveyor
```

---

## 🌱 Database Seeding

There are two types of seed operations.

### ✔ 1) Default seed (custom dataset)
```bash
npm run seed
```

### ✔ 2) Excel seed (official FastBank dataset)
```bash
npm run seed:excel
```

---

## ▶️ Run the Server


### Production mode
```bash
npm run build
npm start
```

Backend will run at:
```
http://localhost:5421
```

---

## 📡 API Endpoints

### Analytics
GET /analytic/metrics/by-type  
GET /analytic/metrics/by-branch  
GET /analytic/metrics/stage-duration  

### KPI Table
GET /analytic/kpi/breaches

---

## 📁 Project Structure

src/  
  modules/  
  seeds/  
  utils/  
  services/  
  database/  
data/  

---

## 🧪 Available Commands

- npm run seed  
- npm run seed:excel  
- npm run build  
- npm start  
