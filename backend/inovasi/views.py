from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.contrib.auth.models import User

from .models import Inovasi
from .serializers import InovasiSerializer


# =========================
# PROFILE
# =========================

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def profile(request):
    user = request.user

    return Response({
        "username": user.username,
        "is_staff": user.is_staff
    })


# =========================
# REGISTER
# =========================

@api_view(['POST'])
def register(request):
    username = request.data.get('username')
    password = request.data.get('password')

    if not username or not password:
        return Response({
            "error": "Username dan password wajib diisi"
        })

    if User.objects.filter(
        username=username
    ).exists():
        return Response({
            "error": "Username sudah digunakan"
        })

    User.objects.create_user(
        username=username,
        password=password
    )

    return Response({
        "message": "Register berhasil"
    })


# =========================
# GET ALL DATA
# =========================

@api_view(['GET'])
def get_inovasi(request):
    data = Inovasi.objects.all()

    serializer = InovasiSerializer(
        data,
        many=True
    )

    return Response(serializer.data)


# =========================
# GET DETAIL
# =========================

@api_view(['GET'])
def detail_inovasi(request, pk):
    try:
        inovasi = Inovasi.objects.get(
            id=pk
        )
    except Inovasi.DoesNotExist:
        return Response(
            {
                "error":
                "Data tidak ditemukan"
            },
            status=404
        )

    serializer = InovasiSerializer(
        inovasi
    )

    return Response(serializer.data)


# =========================
# CREATE
# =========================

@api_view(['POST'])
def create_inovasi(request):
    serializer = InovasiSerializer(
        data=request.data
    )

    if serializer.is_valid():
        serializer.save()
        return Response(
            serializer.data,
            status=201
        )

    return Response(
        serializer.errors,
        status=400
    )


# =========================
# UPDATE
# =========================

@api_view(['PUT'])
def update_inovasi(request, pk):
    try:
        inovasi = Inovasi.objects.get(
            id=pk
        )
    except Inovasi.DoesNotExist:
        return Response(
            {
                "error":
                "Data tidak ditemukan"
            },
            status=404
        )

    serializer = InovasiSerializer(
        inovasi,
        data=request.data
    )

    if serializer.is_valid():
        serializer.save()
        return Response(
            serializer.data
        )

    return Response(
        serializer.errors,
        status=400
    )


# =========================
# DELETE
# =========================

@api_view(['DELETE'])
def delete_inovasi(request, pk):
    try:
        inovasi = Inovasi.objects.get(
            id=pk
        )
    except Inovasi.DoesNotExist:
        return Response(
            {
                "error":
                "Data tidak ditemukan"
            },
            status=404
        )

    inovasi.delete()

    return Response({
        "message":
        "Data berhasil dihapus"
    })