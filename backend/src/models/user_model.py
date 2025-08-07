from datetime import datetime
from werkzeug.security import generate_password_hash, check_password_hash
from src.database.mongodb import get_db
from bson import ObjectId

class User:
    def __init__(self, email, password, first_name, last_name, is_admin=False):
        self.email = email
        self.password_hash = generate_password_hash(password)
        self.first_name = first_name
        self.last_name = last_name
        self.is_admin = is_admin
        self.is_subscribed = False
        self.subscription_end_date = None
        self.created_at = datetime.utcnow()
        self.updated_at = datetime.utcnow()
    
    def to_dict(self):
        return {
            'email': self.email,
            'password_hash': self.password_hash,
            'first_name': self.first_name,
            'last_name': self.last_name,
            'is_admin': self.is_admin,
            'is_subscribed': self.is_subscribed,
            'subscription_end_date': self.subscription_end_date,
            'created_at': self.created_at,
            'updated_at': self.updated_at
        }
    
    def save(self):
        db = get_db()
        result = db.users.insert_one(self.to_dict())
        return result.inserted_id
    
    @staticmethod
    def find_by_email(email):
        db = get_db()
        user_data = db.users.find_one({'email': email})
        if user_data:
            user_data['_id'] = str(user_data['_id'])
        return user_data
    
    @staticmethod
    def find_by_id(user_id):
        db = get_db()
        user_data = db.users.find_one({'_id': ObjectId(user_id)})
        if user_data:
            user_data['_id'] = str(user_data['_id'])
        return user_data
    
    @staticmethod
    def verify_password(password_hash, password):
        return check_password_hash(password_hash, password)
    
    @staticmethod
    def update_subscription(user_id, is_subscribed, end_date=None):
        db = get_db()
        update_data = {
            'is_subscribed': is_subscribed,
            'subscription_end_date': end_date,
            'updated_at': datetime.utcnow()
        }
        result = db.users.update_one(
            {'_id': ObjectId(user_id)},
            {'$set': update_data}
        )
        return result.modified_count > 0

