# Generated for SEO: slug, meta_title, meta_description

from django.db import migrations, models
from django.utils.text import slugify


def backfill_project_slugs(apps, schema_editor):
    Project = apps.get_model('projects', 'Project')
    for p in Project.objects.all():
        if not p.slug:
            base = slugify(p.title) or f'project-{p.id}'
            p.slug = base
            n = 1
            while Project.objects.filter(slug=p.slug).exclude(pk=p.pk).exists():
                p.slug = f'{base}-{n}'
                n += 1
            p.save(update_fields=['slug'])


class Migration(migrations.Migration):

    dependencies = [
        ('projects', '0002_add_performance_indexes'),
    ]

    operations = [
        migrations.AddField(
            model_name='project',
            name='slug',
            field=models.SlugField(blank=True, max_length=255, null=True),
        ),
        migrations.AddField(
            model_name='project',
            name='meta_title',
            field=models.CharField(blank=True, max_length=70),
        ),
        migrations.AddField(
            model_name='project',
            name='meta_description',
            field=models.CharField(blank=True, max_length=160),
        ),
        migrations.RunPython(backfill_project_slugs, migrations.RunPython.noop),
        migrations.AlterField(
            model_name='project',
            name='slug',
            field=models.SlugField(blank=True, max_length=255, unique=True),
        ),
        migrations.AddIndex(
            model_name='project',
            index=models.Index(fields=['slug'], name='projects_pr_slug_8a1b2c_idx'),
        ),
    ]
