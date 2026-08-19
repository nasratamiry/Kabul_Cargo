"""
Django signals for cache invalidation on model changes.
"""
from django.db.models.signals import post_save, post_delete
from django.dispatch import receiver

from apps.services.models import Service, ServiceTranslation
from apps.news.models import NewsArticle
from apps.projects.models import Project

from config.cache_utils import invalidate_services_cache, invalidate_news_cache, invalidate_projects_cache


@receiver([post_save, post_delete])
def invalidate_services(sender, **kwargs):
    if sender in (Service, ServiceTranslation):
        invalidate_services_cache()


@receiver([post_save, post_delete])
def invalidate_news(sender, **kwargs):
    if sender == NewsArticle:
        invalidate_news_cache()


@receiver([post_save, post_delete])
def invalidate_projects(sender, **kwargs):
    if sender == Project:
        invalidate_projects_cache()
