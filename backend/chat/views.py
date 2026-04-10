from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Chat

@api_view(['POST'])
def chat_api(request):
    user_msg = request.data.get('message')

    # SIMPLE AI LOGIC (demo)
    if "hello" in user_msg.lower():
        reply = "Hi! How can I help you?"
    elif "price" in user_msg.lower():
        reply = "Please check product section."
    else:
        reply = "I am your AI assistant."

    # Save to DB
    Chat.objects.create(
        user_message=user_msg,
        bot_response=reply
    )

    return Response({
        "reply": reply
    })