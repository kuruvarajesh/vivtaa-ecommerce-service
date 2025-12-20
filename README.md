# vivtaa-ecommerce-service


src/
│
├── config/
│   ├── db.js                # MongoDB connection
│   └── cloudinary.js        # Cloudinary config
│
├── models/
│   ├── User.js              # User schema
│   └── Product.js           # Product schema
│
├── routes/
│   ├── auth.routes.js       # Auth APIs
│   ├── product.routes.js    # Product APIs
│   └── upload.routes.js     # Image upload API
│
├── middleware/
│   ├── auth.middleware.js   # JWT verification
│   └── upload.js            # Multer config
│
├── server.js
└── .env
