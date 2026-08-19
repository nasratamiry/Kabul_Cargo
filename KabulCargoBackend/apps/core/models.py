from django.db import models


class Company(models.Model):
    name = models.CharField(max_length=255)
    description = models.TextField()
    vision = models.TextField()
    mission = models.TextField()
    founded_year = models.IntegerField()
    certifications = models.TextField(help_text="Comma-separated certifications")
    memberships = models.TextField(help_text="Comma-separated memberships")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Company"
        verbose_name_plural = "Company"

    def __str__(self):
        return self.name
