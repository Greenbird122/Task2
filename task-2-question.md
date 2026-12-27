## Task 2: Database · 6 marks

The previous student kept everything in one table. Here are five rows from it:

| DeliveryID | Date | FarmerNo | FarmerName | Phone | Centre | Litres | Rate | Amount |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| D001 | 2026-10-01 | F012 | Wafula Simiyu | 0700000111 | Kimilili | 25 | 52 | 1300 |
| D002 | 2026-10-01 | F047 | Naliaka Wekesa | 0700000222 | Kimilili | 18 | 52 | 936 |
| D003 | 2026-10-01 | F012 | Wafula Simiyu | 0700000111 | Chwele | 10 | 50 | 500 |
| D004 | 2026-10-02 | F012 | Wafula Simiyu | 0700999888 | Kimilili | 22 | 52 | 1144 |
| D005 | 2026-10-02 | F088 | Makokha Juma | 0700000333 | Chwele | 30 | 50 | 1500 |

**a)** Using these rows, point out two problems caused by keeping everything in one table, including the phone number problem for farmer F012. Split the data into three tables: `farmers`, `centres` and `deliveries`. Draw an ERD showing the primary keys, the foreign keys and how the tables are related. **(2 marks)**

**b)** Write the `CREATE TABLE` statements for your three tables with primary keys and foreign keys. Add a rule that stops litres from being zero or negative. Insert the five rows into your new tables and show the result of `SELECT` on each table. **(2 marks)**

**c)** Write and run SQL for these two reports and show the output: **(2 marks)**

1. Each farmer's total litres and total amount for October 2026.
2. The number of deliveries received at each collection centre.

Then connect the database to the Express server and create the route `GET /api/reports/farmer-totals`, which returns report 1 as JSON. Show it working in the browser or Postman.
