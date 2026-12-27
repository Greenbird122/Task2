# BIT3120 Deliveries & Reports API

## Requirements

- Node.js 18 or newer
- npm (comes with Node)
- XAMPP (for MariaDB/MySQL) — or any MySQL 8 compatible server
- Postman (for testing endpoints)

## 1. Clone and install dependencies

```bash
git clone https://github.com/Greenbird122/Maziwa-Hub-Task-1.git
cd Maziwa-Hub-Task-1
npm install
```

This installs `express`, `jsonwebtoken`, `dotenv`, and `mysql2`.

## 2. Create the `.env` file

In the project root, create a file named `.env`:

```env
JWT_SECRET_KEY=replace_with_a_long_random_secret

DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=maziwa-hub-database
```

Do not commit `.env` to Git.

## 3. Start MariaDB

Open the **XAMPP Control Panel** and click **Start** next to **MySQL**. Wait until it shows as running on port `3306`.

If `root` has no password yet, set one from the XAMPP Shell:

```bash
mysqladmin -u root password
```

## 4. Create the database and tables

From the XAMPP Shell:

```bash
mysql -u root -p
```

Enter your password, then run:

```sql
CREATE DATABASE IF NOT EXISTS `maziwa-hub-database`;
USE `maziwa-hub-database`;

SOURCE C:/Users/PC/Desktop/BIT3120-projects/Task-2/database/Part-B/farmers.sql;
SOURCE C:/Users/PC/Desktop/BIT3120-projects/Task-2/database/Part-B/centres.sql;
SOURCE C:/Users/PC/Desktop/BIT3120-projects/Task-2/database/Part-B/deliveries.sql;
```

```
PS: I used C:/Users/PC/Desktop/BIT3120-projects/ as that is where I created the repo , use the appropriate path please! Else might get an error 2.
```
Type `QUIT;` to exit MySQL.

## 5. Generate a JWT token

```bash
node jwt-token.js
```

Copy the printed token. In Postman, add this header to every protected request:

```text
Authorization: Bearer <paste-token-here>
```

## 6. Run the server

```bash
npm start
```

Server runs at `http://localhost:3000`.

## 7. Test the endpoints

| Method | URL | Auth | Body | Expected |
|---|---|---|---|---|
| `GET` | `/api/deliveries` | none | — | `401 Unauthorized` |
| `GET` | `/api/deliveries` | Bearer | — | `200 OK` with deliveries |
| `POST` | `/api/deliveries` | Bearer | `{"farmerId":12,"litres":20}` | `201 Created` |
| `POST` | `/api/deliveries` | Bearer | `{"farmerId":12,"litres":-5}` | `400 Bad Request` |
| `GET` | `/api/reports/farmer-totals` | Bearer | — | `200 OK` with October totals |

Report 1 expected output:

```json
[
  { "FarmerNo": "F012", "TotalLitres": 57, "TotalAmount": 2944 },
  { "FarmerNo": "F047", "TotalLitres": 18, "TotalAmount": 936  },
  { "FarmerNo": "F088", "TotalLitres": 30, "TotalAmount": 1500 }
]
```

## 8. Project structure

```text
BIT3120-projects/
├── app.js
├── app-defect.js
├── jwt-token.js
├── package.json
├── package-lock.json
├── .env
├── data-access/
│   ├── db.js
│   └── store.js
|__database/
|    |__PART-A/
|    |__PART-B/
|    |__PART-C/
|
├── middleware/
│   └── auth.js
├── controllers/
│   ├── deliveryController.js
│   └── reportController.js
└── routes/
    ├── deliveries.js
    └── reports.js
```

## 9. Quick command summary

```bash
npm install
node jwt-token.js
npm start
```

Both `app.js` and `app-defect.js` listen on port `3000`, so run only one at a time.