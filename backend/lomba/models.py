from django.db import models

class Lomba(models.Model):
    nama = models.CharField(max_length=200)
    peserta = models.CharField(max_length=200)
    nilai = models.IntegerField()

    def __str__(self):
        return self.nama