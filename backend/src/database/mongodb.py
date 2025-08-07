import os
from pymongo import MongoClient
from dotenv import load_dotenv

load_dotenv()

# MongoDB connection
client = None
db = None

def init_db():
    global client, db
    try:
        # Use MongoDB Atlas or in-memory database for deployment
        mongodb_uri = os.getenv('MONGODB_URI', 'mongodb://localhost:27017/lara_kitchen')
        
        # For deployment, we'll use a simple in-memory storage approach
        # In production, you would use MongoDB Atlas or another cloud database
        if 'localhost' in mongodb_uri:
            # Skip MongoDB connection for deployment
            print("Using in-memory storage for deployment")
            return
            
        client = MongoClient(mongodb_uri)
        db = client.get_database()
        
        # Create indexes for better performance
        db.users.create_index("email", unique=True)
        db.products.create_index("name")
        db.orders.create_index("user_id")
        
        print("MongoDB connected successfully!")
    except Exception as e:
        print(f"MongoDB connection failed: {e}")
        print("Using in-memory storage as fallback")

def get_db():
    return db

