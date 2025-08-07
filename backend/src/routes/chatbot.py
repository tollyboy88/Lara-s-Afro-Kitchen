import os
import requests
from flask import Blueprint, request, jsonify

chatbot_bp = Blueprint('chatbot', __name__)

# Hugging Face API configuration
HF_API_KEY = os.getenv('HUGGINGFACE_API_KEY')
HF_API_URL = "https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium"

# FAQ and knowledge base
KNOWLEDGE_BASE = {
    'faq': {
        'What foods do you serve?': 'We serve authentic West African and Caribbean dishes including Smoky Party Jollof Rice, Fried Rice, Peppered Chicken, Peppered Meat, Peppered Fish, Zobo Drink, Tiger Nut Drink, and Kunun Zaki.',
        'Do you cater for events?': 'Yes! We cater for all events - big or small including weddings, birthdays, office lunch, graduation, home orders, and parties.',
        'How can I place an order?': 'You can place orders through our website or contact us directly via WhatsApp at 07460 838 982 or 07411 998 057.',
        'What are your contact details?': 'Email: omolaraolokundun79@gmail.com, WhatsApp: 07460 838 982 or 07411 998 057',
        'Do you offer delivery?': 'Yes, we offer delivery services. Please contact us for delivery areas and charges.',
        'What payment methods do you accept?': 'We accept card payments, Google Pay, and other online payment methods through our secure payment system.'
    },
    'refund_policy': 'We offer refunds for cancelled orders within 2 hours of placing the order. For catering events, cancellations must be made at least 24 hours in advance for a full refund.',
    'tracking': 'You can track your order status in your account dashboard. We will also send you updates via email and SMS.',
    'privacy_policy': 'We protect your personal information and only use it to process your orders and improve our services. We do not share your data with third parties.',
    'terms_of_service': 'By using our services, you agree to our terms including payment policies, delivery terms, and cancellation policies. Full terms are available on our website.'
}

def query_huggingface(payload):
    """Query Hugging Face API"""
    headers = {"Authorization": f"Bearer {HF_API_KEY}"}
    response = requests.post(HF_API_URL, headers=headers, json=payload)
    return response.json()

def find_relevant_answer(question):
    """Find relevant answer from knowledge base"""
    question_lower = question.lower()
    
    # Check FAQ
    for faq_question, answer in KNOWLEDGE_BASE['faq'].items():
        if any(word in question_lower for word in faq_question.lower().split()):
            return answer
    
    # Check for specific topics
    if any(word in question_lower for word in ['refund', 'return', 'money back']):
        return KNOWLEDGE_BASE['refund_policy']
    
    if any(word in question_lower for word in ['track', 'order status', 'delivery']):
        return KNOWLEDGE_BASE['tracking']
    
    if any(word in question_lower for word in ['privacy', 'data', 'information']):
        return KNOWLEDGE_BASE['privacy_policy']
    
    if any(word in question_lower for word in ['terms', 'conditions', 'policy']):
        return KNOWLEDGE_BASE['terms_of_service']
    
    return None

@chatbot_bp.route('/chat', methods=['POST'])
def chat():
    try:
        data = request.get_json()
        
        if 'message' not in data:
            return jsonify({'error': 'Message is required'}), 400
        
        user_message = data['message']
        
        # First, try to find answer in knowledge base
        kb_answer = find_relevant_answer(user_message)
        
        if kb_answer:
            return jsonify({
                'response': kb_answer,
                'source': 'knowledge_base'
            }), 200
        
        # If no answer found in knowledge base, use Hugging Face API
        if HF_API_KEY:
            try:
                hf_response = query_huggingface({
                    "inputs": user_message,
                    "parameters": {"max_length": 100, "temperature": 0.7}
                })
                
                if isinstance(hf_response, list) and len(hf_response) > 0:
                    ai_response = hf_response[0].get('generated_text', '')
                    
                    # Clean up the response
                    if ai_response:
                        return jsonify({
                            'response': ai_response,
                            'source': 'ai'
                        }), 200
            except Exception as e:
                print(f"Hugging Face API error: {e}")
        
        # Fallback response
        fallback_response = """I'm sorry, I couldn't find a specific answer to your question. For immediate assistance, please contact us:

📱 WhatsApp: 07460 838 982 or 07411 998 057
📧 Email: omolaraolokundun79@gmail.com

Our team will be happy to help you with any questions about our delicious West African and Caribbean dishes!"""
        
        return jsonify({
            'response': fallback_response,
            'source': 'fallback',
            'contact_info': {
                'whatsapp': ['07460 838 982', '07411 998 057'],
                'email': 'omolaraolokundun79@gmail.com'
            }
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@chatbot_bp.route('/quick-replies', methods=['GET'])
def get_quick_replies():
    """Get quick reply options for the chatbot"""
    try:
        quick_replies = [
            "🛒 View Menu & Prices",
            "📅 Book for an Event", 
            "📦 Delivery Information",
            "🧾 Order Policies",
            "👩‍🍳 Talk to a Human"
        ]
        
        return jsonify({'quick_replies': quick_replies}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

