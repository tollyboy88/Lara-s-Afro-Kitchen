from datetime import datetime
from src.database.mongodb import get_db
from bson import ObjectId

class Product:
    def __init__(self, name, description, price, category, image_url=None, is_available=True):
        self.name = name
        self.description = description
        self.price = price
        self.category = category
        self.image_url = image_url
        self.is_available = is_available
        self.created_at = datetime.utcnow()
        self.updated_at = datetime.utcnow()
    
    def to_dict(self):
        return {
            'name': self.name,
            'description': self.description,
            'price': self.price,
            'category': self.category,
            'image_url': self.image_url,
            'is_available': self.is_available,
            'created_at': self.created_at,
            'updated_at': self.updated_at
        }
    
    def save(self):
        db = get_db()
        result = db.products.insert_one(self.to_dict())
        return result.inserted_id
    
    @staticmethod
    def find_all():
        db = get_db()
        products = list(db.products.find({'is_available': True}))
        for product in products:
            product['_id'] = str(product['_id'])
        return products
    
    @staticmethod
    def find_by_id(product_id):
        db = get_db()
        product = db.products.find_one({'_id': ObjectId(product_id)})
        if product:
            product['_id'] = str(product['_id'])
        return product
    
    @staticmethod
    def find_by_category(category):
        db = get_db()
        products = list(db.products.find({'category': category, 'is_available': True}))
        for product in products:
            product['_id'] = str(product['_id'])
        return products
    
    @staticmethod
    def search(query):
        db = get_db()
        products = list(db.products.find({
            '$and': [
                {'is_available': True},
                {'$or': [
                    {'name': {'$regex': query, '$options': 'i'}},
                    {'description': {'$regex': query, '$options': 'i'}},
                    {'category': {'$regex': query, '$options': 'i'}}
                ]}
            ]
        }))
        for product in products:
            product['_id'] = str(product['_id'])
        return products
    
    @staticmethod
    def update(product_id, update_data):
        db = get_db()
        update_data['updated_at'] = datetime.utcnow()
        result = db.products.update_one(
            {'_id': ObjectId(product_id)},
            {'$set': update_data}
        )
        return result.modified_count > 0
    
    @staticmethod
    def delete(product_id):
        db = get_db()
        result = db.products.update_one(
            {'_id': ObjectId(product_id)},
            {'$set': {'is_available': False, 'updated_at': datetime.utcnow()}}
        )
        return result.modified_count > 0

