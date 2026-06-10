from rest_framework.routers import DefaultRouter
from .views import LombaViewSet

router = DefaultRouter()
router.register(r'', LombaViewSet)

urlpatterns = router.urls