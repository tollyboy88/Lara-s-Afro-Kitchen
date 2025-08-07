from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from src.models.user_model import User
from src.models.product_model import Product
from src.models.order_model import Order

admin_bp = Blueprint('admin', __name__)

def admin_required(f):
    """Decorator to require admin privileges"""
    def decorated_function(*args, **kwargs):
        user_id = get_jwt_identity()
        user = User.find_by_id(user_id)
        
        if not user or not user.get('is_admin', False):
            return jsonify({'error': 'Admin privileges required'}), 403
        
        return f(*args, **kwargs)
    
    decorated_function.__name__ = f.__name__
    return decorated_function

# Product management
@admin_bp.route('/products', methods=['POST'])
@jwt_required()
@admin_required
def create_product():
    try:
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['name', 'description', 'price', 'category']
        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'{field} is required'}), 400
        
        # Create product
        product = Product(
            name=data['name'],
            description=data['description'],
            price=data['price'],
            category=data['category'],
            image_url=data.get('image_url'),
            is_available=data.get('is_available', True)
        )
        
        product_id = product.save()
        
        return jsonify({
            'message': 'Product created successfully',
            'product_id': str(product_id)
        }), 201
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@admin_bp.route('/products', methods=['GET'])
@jwt_required()
@admin_required
def get_all_products():
    try:
        # Get all products including unavailable ones for admin
        from src.database.mongodb import get_db
        db = get_db()
        products = list(db.products.find())
        for product in products:
            product['_id'] = str(product['_id'])
        
        return jsonify({'products': products}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@admin_bp.route('/products/<product_id>', methods=['PUT'])
@jwt_required()
@admin_required
def update_product(product_id):
    try:
        data = request.get_json()
        
        # Remove fields that shouldn't be updated directly
        update_data = {k: v for k, v in data.items() if k not in ['_id', 'created_at']}
        
        success = Product.update(product_id, update_data)
        
        if not success:
            return jsonify({'error': 'Product not found or update failed'}), 404
        
        return jsonify({'message': 'Product updated successfully'}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@admin_bp.route('/products/<product_id>', methods=['DELETE'])
@jwt_required()
@admin_required
def delete_product(product_id):
    try:
        success = Product.delete(product_id)
        
        if not success:
            return jsonify({'error': 'Product not found'}), 404
        
        return jsonify({'message': 'Product deleted successfully'}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Order management
@admin_bp.route('/orders', methods=['GET'])
@jwt_required()
@admin_required
def get_all_orders():
    try:
        orders = Order.find_all()
        return jsonify({'orders': orders}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@admin_bp.route('/orders/<order_id>/status', methods=['PUT'])
@jwt_required()
@admin_required
def update_order_status(order_id):
    try:
        data = request.get_json()
        
        if 'status' not in data:
            return jsonify({'error': 'Status is required'}), 400
        
        valid_statuses = ['pending', 'paid', 'processing', 'completed', 'cancelled']
        if data['status'] not in valid_statuses:
            return jsonify({'error': 'Invalid status'}), 400
        
        success = Order.update_status(order_id, data['status'])
        
        if not success:
            return jsonify({'error': 'Order not found'}), 404
        
        return jsonify({'message': 'Order status updated successfully'}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Dashboard stats
@admin_bp.route('/dashboard/stats', methods=['GET'])
@jwt_required()
@admin_required
def get_dashboard_stats():
    try:
        from src.database.mongodb import get_db
        db = get_db()
        
        # Get basic stats
        total_users = db.users.count_documents({})
        total_products = db.products.count_documents({'is_available': True})
        total_orders = db.orders.count_documents({})
        pending_orders = db.orders.count_documents({'status': 'pending'})
        
        # Calculate total revenue
        pipeline = [
            {'$match': {'status': {'$in': ['paid', 'completed']}}},
            {'$group': {'_id': None, 'total_revenue': {'$sum': '$total_amount'}}}
        ]
        revenue_result = list(db.orders.aggregate(pipeline))
        total_revenue = revenue_result[0]['total_revenue'] if revenue_result else 0
        
        return jsonify({
            'stats': {
                'total_users': total_users,
                'total_products': total_products,
                'total_orders': total_orders,
                'pending_orders': pending_orders,
                'total_revenue': total_revenue
            }
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

