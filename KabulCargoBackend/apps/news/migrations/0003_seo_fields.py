# Generated for SEO: meta_title, meta_description

from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('news', '0002_add_performance_indexes'),
    ]

    operations = [
        migrations.AddField(
            model_name='newsarticle',
            name='meta_title',
            field=models.CharField(blank=True, max_length=70),
        ),
        migrations.AddField(
            model_name='newsarticle',
            name='meta_description',
            field=models.CharField(blank=True, max_length=160),
        ),
    ]
