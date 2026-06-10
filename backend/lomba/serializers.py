from rest_framework import serializers
from .models import Lomba

class LombaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Lomba
        fields = '__all__'