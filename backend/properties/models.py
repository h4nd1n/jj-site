from django.db import models

class Property(models.Model):
    TYPE_CHOICES = (
        ('sale', 'For Sale'),
        ('rent', 'For Rent'),
    )
    
    PROPERTY_TYPE_CHOICES = (
        ('Villa', 'Villa'),
        ('Condo', 'Condominium'),
        ('Land', 'Land'),
    )

    title = models.CharField(max_length=200)
    location = models.CharField(max_length=200)
    price = models.DecimalField(max_digits=12, decimal_places=0) # например, 120,000,000
    type = models.CharField(max_length=10, choices=TYPE_CHOICES, default='sale')
    property_type = models.CharField(max_length=20, choices=PROPERTY_TYPE_CHOICES, default='Villa')
    beds = models.IntegerField(default=0)
    baths = models.IntegerField(default=0)
    area = models.IntegerField(default=0, help_text="Площадь в кв.м")
    description = models.TextField(blank=True)
    
    # Хранение списков в формате JSON
    features = models.JSONField(default=list, blank=True)
    
    # Используем URLField для соответствия использованию Unsplash. 
    # В реальном приложении с загрузкой файлов используйте ImageField.
    image = models.URLField(max_length=500, help_text="URL главного изображения") 
    images = models.JSONField(default=list, blank=True, help_text="Список URL изображений галереи")

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.title} ({self.type})"
    
    @property
    def formatted_price(self):
        return "{:,}".format(int(self.price))
