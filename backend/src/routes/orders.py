import os
import stripe
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from src.models.order_model import Order
from src.models.user_model import User

# Configure Stripe
stripe.api_key = os.getenv('STRIPE_SECRET_KEY')

orders_bp = Blueprint('orders', __name__)

@orders_bp.route('/', methods=['POST'])
@jwt_required()
def create_order():
    try:
        user_id = get_jwt_identity()
        data = request.get_json()
        
        # Validate required fields
        if 'items' not in data or 'total_amount' not in data:
            return jsonify({'error': 'Items and total_amount are required'}), 400
        
        # Create order
        order = Order(
            user_id=user_id,
            items=data['items'],
            total_amount=data['total_amount']
        )
        
        order_id = order.save()
        
        return jsonify({
            'message': 'Order created successfully',
            'order_id': str(order_id)
        }), 201
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@orders_bp.route('/my-orders', methods=['GET'])
@jwt_required()
def get_my_orders():
    try:
        user_id = get_jwt_identity()
        orders = Order.find_by_user(user_id)
        
        return jsonify({'orders': orders}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@orders_bp.route('/<order_id>', methods=['GET'])
@jwt_required()
def get_order(order_id):
    try:
        user_id = get_jwt_identity()
        order = Order.find_by_id(order_id)
        
        if not order:
            return jsonify({'error': 'Order not found'}), 404
        
        # Check if user owns the order or is admin
        user = User.find_by_id(user_id)
        if order['user_id'] != user_id and not user.get('is_admin', False):
            return jsonify({'error': 'Unauthorized'}), 403
        
        return jsonify({'order': order}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@orders_bp.route('/create-payment-intent', methods=['POST'])
@jwt_required()
def create_payment_intent():
    try:
        data = request.get_json()
        
        if 'amount' not in data or 'order_id' not in data:
            return jsonify({'error': 'Amount and order_id are required'}), 400
        
        # Create payment intent with Stripe
        intent = stripe.PaymentIntent.create(
            amount=int(data['amount'] * 100),  # Convert to cents
            currency='gbp',  # British Pounds
            metadata={'order_id': data['order_id']}
        )
        
        # Update order with payment intent ID
        Order.update_payment_intent(data['order_id'], intent.id)
        
        return jsonify({
            'client_secret': intent.client_secret,
            'payment_intent_id': intent.id
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@orders_bp.route('/confirm-payment', methods=['POST'])
@jwt_required()
def confirm_payment():
    try:
        data = request.get_json()
        
        if 'payment_intent_id' not in data or 'order_id' not in data:
            return jsonify({'error': 'Payment intent ID and order ID are required'}), 400
        
        # Retrieve payment intent from Stripe
        intent = stripe.PaymentIntent.retrieve(data['payment_intent_id'])
        
        if intent.status == 'succeeded':
            # Update order status to paid
            Order.update_status(data['order_id'], 'paid')
            
            return jsonify({
                'message': 'Payment confirmed successfully',
                'status': 'paid'
            }), 200
        else:
            return jsonify({
                'error': 'Payment not completed',
                'status': intent.status
            }), 400
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

