from django.urls import path

from .views import (
    get_inovasi,
    detail_inovasi,
    create_inovasi,
    update_inovasi,
    delete_inovasi,
    profile,
    register,
)

urlpatterns = [
    # CRUD INOVASI
    path('', get_inovasi),
    path('<int:pk>/', detail_inovasi),
    path('create/', create_inovasi),
    path('update/<int:pk>/', update_inovasi),
    path('delete/<int:pk>/', delete_inovasi),

    # AUTH
    path('profile/', profile),
    path('register/', register),
]