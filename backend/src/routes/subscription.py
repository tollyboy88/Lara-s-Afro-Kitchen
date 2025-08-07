import os
import stripe
from datetime import datetime, timedelta
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from src.models.user_model import User

# Configure Stripe
stripe.api_key = os.getenv('STRIPE_SECRET_KEY')

subscription_bp = Blueprint('subscription', __name__)

@subscription_bp.route('/create-payment-intent', methods=['POST'])
@jwt_required()
def create_subscription_payment_intent():
    try:
        data = request.get_json()
        
        # Default subscription price (can be customized)
        subscription_price = data.get('amount', 9.99)  # £9.99 per month
        
        # Create payment intent with Stripe
        intent = stripe.PaymentIntent.create(
            amount=int(subscription_price * 100),  # Convert to pence
            currency='gbp',
            metadata={
                'type': 'subscription',
                'user_id': get_jwt_identity()
            }
        )
        
        return jsonify({
            'client_secret': intent.client_secret,
            'payment_intent_id': intent.id,
            'amount': subscription_price
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@subscription_bp.route('/confirm-payment', methods=['POST'])
@jwt_required()
def confirm_subscription_payment():
    try:
        user_id = get_jwt_identity()
        data = request.get_json()
        
        if 'payment_intent_id' not in data:
            return jsonify({'error': 'Payment intent ID is required'}), 400
        
        # Retrieve payment intent from Stripe
        intent = stripe.PaymentIntent.retrieve(data['payment_intent_id'])
        
        if intent.status == 'succeeded':
            # Update user subscription status
            end_date = datetime.utcnow() + timedelta(days=30)  # 30-day subscription
            success = User.update_subscription(user_id, True, end_date)
            
            if success:
                return jsonify({
                    'message': 'Subscription activated successfully',
                    'subscription_end_date': end_date.isoformat()
                }), 200
            else:
                return jsonify({'error': 'Failed to update subscription'}), 500
        else:
            return jsonify({
                'error': 'Payment not completed',
                'status': intent.status
            }), 400
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@subscription_bp.route('/status', methods=['GET'])
@jwt_required()
def get_subscription_status():
    try:
        user_id = get_jwt_identity()
        user = User.find_by_id(user_id)
        
        if not user:
            return jsonify({'error': 'User not found'}), 404
        
        is_active = False
        if user.get('is_subscribed') and user.get('subscription_end_date'):
            end_date = user['subscription_end_date']
            if isinstance(end_date, str):
                end_date = datetime.fromisoformat(end_date.replace('Z', '+00:00'))
            is_active = datetime.utcnow() < end_date
        
        return jsonify({
            'is_subscribed': user.get('is_subscribed', False),
            'is_active': is_active,
            'subscription_end_date': user.get('subscription_end_date')
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@subscription_bp.route('/cancel', methods=['POST'])
@jwt_required()
def cancel_subscription():
    try:
        user_id = get_jwt_identity()
        
        # Update user subscription status
        success = User.update_subscription(user_id, False, None)
        
        if success:
            return jsonify({'message': 'Subscription cancelled successfully'}), 200
        else:
            return jsonify({'error': 'Failed to cancel subscription'}), 500
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

