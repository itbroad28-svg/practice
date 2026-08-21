# E-commerce Mini Project (Node.js + Express + MongoDB)

Ye project 2 websites deta hai:
1. **Admin Dashboard** (`/admin`) — yahan se product upload hota hai (naam, price, description, image, stock) aur discount/offer set kiya jata hai (kitna % discount, kab tak chalega). Customer ke orders bhi yahan dikhte hain.
2. **User Store** (`/` ya `/store`) — modern Daraz-jaisi shopping site: hero/splash section jisme admin ke marked "Featured" products dikhte hain (top 6), star ratings & review counts, search, sort, discount badges, live "offer khatam hone mein" countdown, Add to Cart (cart drawer with quantity control, saved in browser), aur Buy Now (quick single-item checkout).

Sara data (products + orders) **MongoDB** me save hota hai. Cart sirf customer ke browser (localStorage) me save hota hai — jab tak checkout na ho.

### Discount / Offer feature kaise kaam karta hai
- Admin ek product par discount % aur (optional) expiry date/time set kar sakta hai.
- Store par woh product discount badge, kata hua purana price, aur live countdown ke sath dikhta hai.
- Jaise hi expiry time guzar jata hai, discount khud-ba-khud hat jata hai (backend aur frontend dono is check karte hain) — customer se hamesha sahi/current price hi charge hota hai.

---

## 1. Requirements
- [Node.js](https://nodejs.org) installed ho (v18+)
- [MongoDB](https://www.mongodb.com/try/download/community) local install ho, YA MongoDB Atlas (free cloud) ka connection string ho

---

## 2. Setup Steps

```bash
# 1. Project folder me jayein
cd practice

# 2. Dependencies install karein
npm install

# 3. .env file banayein (.env.example ko copy karke)
cp .env.example .env
```

`.env` file open karein aur `MONGO_URI` set karein:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/ecommerce_db
```

Agar aap MongoDB Atlas use kar rahe hain, to URI kuch is tarah hoga:
```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce_db
```

---

## 3. Project Run karein

```bash
npm start
```

Agar changes karte waqt auto-restart chahiye to:
```bash
npm run dev
```

Terminal me ye dikhega:
```
MongoDB connected
Server chal raha hai: http://localhost:5000
```

---

## 4. Websites kholein

- **User Store (customer wali site):** http://localhost:5000/
- **Admin Dashboard (product upload wali site):** http://localhost:5000/admin

---

## 5. Kaise kaam karta hai

1. Admin Dashboard (`/admin`) khol kar "Product Upload" tab se naya product add karein (image ke saath).
2. Ye product turant User Store (`/`) par show ho jayega.
3. Customer store par "Buy Now" click kare, apni details (naam, phone, address, quantity) bhare aur order confirm kare.
4. Ye order MongoDB me save hoga aur Admin Dashboard ke "Orders" tab me turant dikhega — waha se aap order ka status (Pending/Confirmed/Delivered) bhi change kar sakte hain.

---

## 6. Project Structure

```
practice/
├── server.js                 # Main Express server
├── models/
│   ├── Product.js            # Product schema
│   └── Order.js               # Order schema
├── routes/
│   ├── productRoutes.js      # Product APIs (add/list/delete + image upload)
│   └── orderRoutes.js         # Order APIs (place order/list/update status)
├── admin/                     # Admin Dashboard website (HTML/CSS/JS)
│   ├── index.html
│   ├── style.css
│   └── script.js
├── store/                     # User Store website (HTML/CSS/JS)
│   ├── index.html
│   ├── style.css
│   └── script.js
└── public/uploads/            # Uploaded product images yahan save hoti hain
```

---

## 7. API Endpoints (reference)

| Method | Endpoint              | Kaam                              |
|--------|------------------------|------------------------------------|
| POST   | /api/products           | Naya product add (image ke sath)   |
| GET    | /api/products            | Sare products ki list              |
| PUT    | /api/products/:id        | Product/discount update            |
| DELETE | /api/products/:id       | Product delete                     |
| POST   | /api/orders              | Naya order place                    |
| GET    | /api/orders               | Sare orders ki list (admin)        |
| PUT    | /api/orders/:id           | Order status update                |

---

Agar koi error aaye to sab se pehle check karein ke MongoDB service chal rahi hai ya nahi (`mongod` command se local MongoDB start hoti hai).
