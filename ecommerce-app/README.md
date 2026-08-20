# E-commerce Project (Node.js + Express + MongoDB) — Daraz-style

Ye project 2 websites deta hai:

1. **Admin Dashboard** (`/admin`) — sidebar wala full dashboard: Dashboard stats, Product upload (multiple pictures + offer price), Categories (pic + naam), Orders, Reviews moderation, aur Site Settings (header/footer/splash screen control).
2. **User Store** (`/` ya `/store`) — Daraz jaisi shopping site: splash screen, category chips, search, sort, discount badges (purani price pe line + nayi offer price), live "offer khatam hone mein" countdown, product detail page (2-3 pictures ki gallery + reviews + apna review dena), Add to Cart (cart drawer), aur Buy Now (quick checkout).

Sara data (products, categories, orders, reviews, site settings) **MongoDB** me save hota hai. Cart sirf customer ke browser (localStorage) me save hota hai — jab tak checkout na ho.

---

## Naye Features (A to Z)

### Admin Dashboard se poori site control hoti hai
- **Dashboard**: total products, categories, orders, pending orders, total sales, low-stock warning — sab ek nazar mein.
- **Product Upload**: naam, category, price, description, **2-3 pictures** (Daraz jaisi gallery), stock, aur offer/discount (% + expiry time).
- **Categories**: naya category banayein — sirf naam aur ek picture. Yehi categories store ke header ke neeche chips ki tarah dikhti hain aur customer un par click kar ke us category ke products dekh sakta hai.
- **Orders**: har order ka naam/phone/address/status (Pending → Confirmed → Delivered) yahan dikhta hai, status yahan se hi update hota hai.
- **Reviews**: customers ke diye hue reviews yahan dikhte hain, chahen to delete kar sakte hain.
- **Site Settings**:
  - **Header**: site ka naam, logo (emoji ya khud ki picture upload), top promo bar ka text.
  - **Splash Screen**: app/site khulte hi 2-3 second ke liye ek featured product ke sath splash dikhta hai (on/off switch, tagline, duration sab customize hoti hai).
  - **Footer**: about text, phone, email, address, Facebook/Instagram/WhatsApp links, copyright text — sab yahan se set hota hai aur turant store ke footer par reflect hota hai.

### User Store — Daraz jaisi shopping experience
- **Splash Screen**: pehli baar site kholte hi animated splash — logo, tagline aur admin ka feature kiya hua product.
- **Category Chips**: header ke neeche category pictures ki row, click kar ke us category ke products filter ho jate hain.
- **Offer Price Display**: jab bhi discount active ho — nayi (offer) price bold dikhti hai, purani price par line (strike-through) lagi hoti hai, aur "%off" badge alag se dikhta hai. Discount expire hone par sab khud-ba-khud purani price par wapas aa jata hai.
- **Product Detail Page**: product par click karte hi 2-3 pictures ki gallery (thumbnails se image switch hoti hai), price/offer, stock status, Add to Cart / Buy Now, aur neeche **reviews section** — average rating, sab reviews ki list, aur khud review dene ka form (naam + star rating + comment).
- **Cart & Checkout**: pehle jaisa hi — cart drawer (quantity control), Buy Now se seedha checkout, order place hote hi Admin Dashboard ke Orders tab me turant dikh jata hai.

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
cd ecommerce-app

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

1. Admin Dashboard (`/admin`) khol kar sab se pehle **Site Settings** se header/footer/splash set karein.
2. **Categories** tab se apni categories banayein (naam + picture).
3. **Product Upload** tab se naya product add karein — category chunein, 2-3 pictures upload karein, price/offer set karein.
4. Ye product turant User Store (`/`) par category chips ke neeche aur "Aaj ki Deals" grid me show ho jayega.
5. Customer product par click kar ke gallery, reviews dekh sakta hai, apna review de sakta hai, "Buy Now" ya "Add to Cart" kar sakta hai.
6. Customer apni details (naam, phone, address, quantity) bhar kar order confirm karta hai.
7. Ye order MongoDB me save hoga aur Admin Dashboard ke "Orders" tab me turant dikhega — waha se order ka status (Pending/Confirmed/Delivered) bhi change kar sakte hain.

---

## 6. Project Structure

```
ecommerce-app/
├── server.js                 # Main Express server
├── models/
│   ├── Product.js            # Product schema (category, images[], discount, ratings)
│   ├── Order.js              # Order schema
│   ├── Category.js           # Category schema (name + image)
│   ├── Review.js              # Review schema (rating + comment)
│   └── SiteConfig.js          # Header/Footer/Splash settings (singleton)
├── routes/
│   ├── productRoutes.js      # Product APIs (add/list/delete + multi-image upload)
│   ├── orderRoutes.js         # Order APIs (place order/list/update status)
│   ├── categoryRoutes.js      # Category APIs (add/list/delete + image upload)
│   ├── reviewRoutes.js        # Review APIs (add/list per product/delete)
│   └── configRoutes.js        # Site settings API (get/update)
├── admin/                     # Admin Dashboard website (HTML/CSS/JS, sidebar layout)
│   ├── index.html
│   ├── style.css
│   └── script.js
├── store/                     # User Store website (HTML/CSS/JS, Daraz-style UI)
│   ├── index.html
│   ├── style.css
│   └── script.js
└── public/uploads/            # Uploaded product/category/logo images yahan save hoti hain
```

---

## 7. API Endpoints (reference)

| Method | Endpoint                     | Kaam                                        |
|--------|-------------------------------|----------------------------------------------|
| POST   | /api/products                 | Naya product add (images ke sath)            |
| GET    | /api/products                 | Sare products ki list (?category=id se filter) |
| GET    | /api/products/:id              | Ek product ki details                        |
| PUT    | /api/products/:id              | Product/discount/category update              |
| DELETE | /api/products/:id              | Product delete                                |
| POST   | /api/categories                | Nayi category add (naam + picture)            |
| GET    | /api/categories                | Sari categories ki list                       |
| PUT    | /api/categories/:id             | Category update                               |
| DELETE | /api/categories/:id             | Category delete                               |
| POST   | /api/orders                    | Naya order place                              |
| GET    | /api/orders                     | Sare orders ki list (admin)                   |
| PUT    | /api/orders/:id                  | Order status update                           |
| POST   | /api/reviews                    | Naya review add                               |
| GET    | /api/reviews/product/:productId  | Ek product ke sare reviews                    |
| GET    | /api/reviews                     | Sare reviews (admin)                          |
| DELETE | /api/reviews/:id                  | Review delete                                 |
| GET    | /api/config                      | Site settings (header/footer/splash)          |
| PUT    | /api/config                       | Site settings update                          |

---

Agar koi error aaye to sab se pehle check karein ke MongoDB service chal rahi hai ya nahi (`mongod` command se local MongoDB start hoti hai).
