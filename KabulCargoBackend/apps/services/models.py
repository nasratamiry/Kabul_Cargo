from django.db import models
from django.utils.text import slugify

LANGUAGE_CHOICES = [
    ('en', 'English'),
    ('fa', 'Dari'),
    ('ps', 'Pashto'),
]


class Service(models.Model):
    name = models.CharField(max_length=255)
    description = models.TextField()
    icon = models.CharField(max_length=100, blank=True, help_text="Icon class or name")
    slug = models.SlugField(max_length=255, unique=True, blank=True)
    active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['name']
        verbose_name = "Service"
        verbose_name_plural = "Services"
        indexes = [
            models.Index(fields=['slug']),
            models.Index(fields=['created_at']),
        ]

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name

    def get_translation(self, language):
        """Get translation for language. Fallback: en -> Service base fields."""
        translation = self.translations.filter(language=language).first()
        if translation:
            return translation.name, translation.description
        if language != 'en':
            en_translation = self.translations.filter(language='en').first()
            if en_translation:
                return en_translation.name, en_translation.description
        return self.name, self.description


class ServiceTranslation(models.Model):
    service = models.ForeignKey(
        Service,
        on_delete=models.CASCADE,
        related_name='translations'
    )
    language = models.CharField(max_length=5, choices=LANGUAGE_CHOICES)
    name = models.CharField(max_length=255)
    description = models.TextField()

    class Meta:
        ordering = ['language']
        verbose_name = 'Service Translation'
        verbose_name_plural = 'Service Translations'
        unique_together = [['service', 'language']]
        indexes = [
            models.Index(fields=['language']),
        ]

    def __str__(self):
        return f'{self.service.slug} ({self.get_language_display()})'
