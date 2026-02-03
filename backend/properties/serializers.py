from rest_framework import serializers
from .models import Property

class PropertySerializer(serializers.ModelSerializer):
    formattedPrice = serializers.SerializerMethodField()
    
    class Meta:
        model = Property
        fields = '__all__'
        
    def get_formattedPrice(self, obj):
        return obj.formatted_price
