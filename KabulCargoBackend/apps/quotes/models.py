from django.db import models


class Quote(models.Model):
    SERVICE_TYPE_CHOICES = [
        ('air_freight', 'Air Freight'),
        ('sea_freight', 'Sea Freight'),
        ('land_freight', 'Land Freight'),
        ('express', 'Express'),
        ('customs_clearance', 'Customs Clearance'),
        ('warehousing', 'Warehousing'),
        ('full_truck_load', 'Full Truck Load'),
        ('less_than_truck_load', 'Less Than Truck Load'),
    ]

    STATUS_CHOICES = [
        ('new', 'New'),
        ('reviewing', 'Reviewing'),
        ('quoted', 'Quoted'),
        ('closed', 'Closed'),
    ]

    service_type = models.CharField(max_length=50, choices=SERVICE_TYPE_CHOICES)
    origin = models.CharField(max_length=255)
    destination = models.CharField(max_length=255)
    cargo_description = models.TextField()
    weight = models.DecimalField(max_digits=12, decimal_places=3, help_text='Weight in kg')
    volume = models.DecimalField(max_digits=12, decimal_places=3, help_text='Volume in cubic meters', null=True, blank=True)
    company_name = models.CharField(max_length=255)
    contact_person = models.CharField(max_length=255)
    email = models.EmailField()
    phone = models.CharField(max_length=50)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='new')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Quote'
        verbose_name_plural = 'Quotes'
        indexes = [
            models.Index(fields=['status']),
            models.Index(fields=['created_at']),
        ]

    def __str__(self):
        return f'{self.company_name} - {self.origin} to {self.destination}'
