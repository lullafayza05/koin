from rest_framework import viewsets
from .models import Lomba
from .serializers import LombaSerializer

class LombaViewSet(viewsets.ModelViewSet):
    queryset = Lomba.objects.all()
    serializer_class = LombaSerializer