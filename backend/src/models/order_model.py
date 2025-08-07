from datetime import datetime
from src.database.mongodb import get_db
from bson import ObjectId

class Order:
    def __init__(self, user_id, items, total_amount, status='pending', payment_intent_id=None):
        self.user_id = user_id
        self.items = items  # List of {product_id, name, price, quantity}
        self.total_amount = total_amount
        self.status = status  # pending, paid, processing, completed, cancelled
        self.payment_intent_id = payment_intent_id
        self.created_at = datetime.utcnow()
        self.updated_at = datetime.utcnow()
    
    def to_dict(self):
        return {
            'user_id': self.user_id,
            'items': self.items,
            'total_amount': self.total_amount,
            'status': self.status,
            'payment_intent_id': self.payment_intent_id,
            'created_at': self.created_at,
            'updated_at': self.updated_at
        }
    
    def save(self):
        db = get_db()
        result = db.orders.insert_one(self.to_dict())
        return result.inserted_id
    
    @staticmethod
    def find_by_user(user_id):
        db = get_db()
        orders = list(db.orders.find({'user_id': user_id}).sort('created_at', -1))
        for order in orders:
            order['_id'] = str(order['_id'])
        return orders
    
    @staticmethod
    def find_by_id(order_id):
        db = get_db()
        order = db.orders.find_one({'_id': ObjectId(order_id)})
        if order:
            order['_id'] = str(order['_id'])
        return order
    
    @staticmethod
    def find_all():
        db = get_db()
        orders = list(db.orders.find().sort('created_at', -1))
        for order in orders:
            order['_id'] = str(order['_id'])
        return orders
    
    @staticmethod
    def update_status(order_id, status):
        db = get_db()
        result = db.orders.update_one(
            {'_id': ObjectId(order_id)},
            {'$set': {'status': status, 'updated_at': datetime.utcnow()}}
        )
        return result.modified_count > 0
    
    @staticmethod
    def update_payment_intent(order_id, payment_intent_id):
        db = get_db()
        result = db.orders.update_one(
            {'_id': ObjectId(order_id)},
            {'$set': {'payment_intent_id': payment_intent_id, 'updated_at': datetime.utcnow()}}
        )
        return result.modified_count > 0

