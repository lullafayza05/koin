from django.db import models

class Inovasi(models.Model):
    TAHAPAN_CHOICES = [
        ('Inisiatif', 'Inisiatif'),
        ('Uji Coba', 'Uji Coba'),
        ('Penerapan', 'Penerapan'),
    ]

    namaInovasi = models.CharField(
        max_length=255,
        blank=True,
        null=True
    )

    namaAkun = models.CharField(
        max_length=255,
        blank=True,
        null=True
    )

    tahapan = models.CharField(
        max_length=20,
        choices=TAHAPAN_CHOICES,
        blank=True,
        null=True
    )

    koordinat = models.CharField(
        max_length=255,
        blank=True,
        null=True
    )

    urusan = models.CharField(
        max_length=255,
        blank=True,
        null=True
    )

    waktuUji = models.DateField(
        blank=True,
        null=True
    )

    waktuPenerapan = models.DateField(
        blank=True,
        null=True
    )

    kematangan = models.CharField(
        max_length=100,
        blank=True,
        null=True
    )

    def __str__(self):
        return self.namaInovasi or "Inovasi"

    class Meta:
        verbose_name = "Inovasi"
        verbose_name_plural = "Inovasi"