#!/usr/bin/env python3
"""
Script to populate the database with initial products and admin user
"""
import sys
import os
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

from src.database.mongodb import init_db
from src.models.product_model import Product
from src.models.user_model import User

def seed_products():
    """Add initial products to the database"""
    products = [
        {
            'name': 'Smoky Party Jollof Rice',
            'description': 'Authentic West African jollof rice with smoky flavors, perfect for parties and events',
            'price': 12.99,
            'category': 'Rice Dishes',
            'image_url': '/images/jollof-rice.jpg'
        },
        {
            'name': 'Fried Rice',
            'description': 'Delicious fried rice with vegetables and your choice of protein',
            'price': 11.99,
            'category': 'Rice Dishes',
            'image_url': '/images/fried-rice.jpg'
        },
        {
            'name': 'Peppered Chicken',
            'description': 'Spicy and flavorful peppered chicken, a Caribbean favorite',
            'price': 15.99,
            'category': 'Meat & Chicken',
            'image_url': '/images/peppered-chicken.jpg'
        },
        {
            'name': 'Peppered Meat',
            'description': 'Tender beef in spicy pepper sauce',
            'price': 16.99,
            'category': 'Meat & Chicken',
            'image_url': '/images/peppered-meat.jpg'
        },
        {
            'name': 'Peppered Fish',
            'description': 'Fresh fish cooked in aromatic pepper sauce',
            'price': 18.99,
            'category': 'Fish',
            'image_url': '/images/peppered-fish.jpg'
        },
        {
            'name': 'Zobo Drink',
            'description': 'Refreshing Nigerian herbal drink with natural flavors',
            'price': 4.99,
            'category': 'Drinks',
            'image_url': '/images/zobo-drink.jpg'
        },
        {
            'name': 'Tiger Nut Drink',
            'description': 'Creamy and nutritious tiger nut drink',
            'price': 5.99,
            'category': 'Beverages',
            'image_url': '/images/tiger-nut-drink.jpg'
        },
        {
            'name': 'Kunun Zaki',
            'description': 'Traditional Nigerian drink made from millet and spices',
            'price': 5.49,
            'category': 'Beverages',
            'image_url': '/images/kunun-zaki.jpg'
        }
    ]
    
    print("Adding products to database...")
    for product_data in products:
        product = Product(**product_data)
        product_id = product.save()
        print(f"Added product: {product_data['name']} (ID: {product_id})")

def create_admin_user():
    """Create an admin user"""
    admin_email = "admin@larakitchen.com"
    
    # Check if admin already exists
    existing_admin = User.find_by_email(admin_email)
    if existing_admin:
        print("Admin user already exists")
        return
    
    admin_user = User(
        email=admin_email,
        password="admin123",  # Change this in production
        first_name="Admin",
        last_name="User",
        is_admin=True
    )
    
    admin_id = admin_user.save()
    print(f"Created admin user: {admin_email} (ID: {admin_id})")
    print("Admin password: admin123 (Please change this in production)")

if __name__ == "__main__":
    print("Initializing database...")
    init_db()
    
    print("Seeding database with initial data...")
    seed_products()
    create_admin_user()
    
    print("Database seeding completed!")

