"""
Management command to seed initial Service records.
Idempotent: only creates services that do not exist (by slug).
Run: python manage.py seed_services
Safe for production: no destructive operations.
"""
from django.core.management.base import BaseCommand

from apps.services.models import Service, ServiceTranslation

# Matches frontend servicesConfig.ts slugs
INITIAL_SERVICES = [
    {'slug': 'road-freight', 'name': 'Road Freight', 'description': 'Reliable road freight and trucking services.'},
    {'slug': 'air-freight', 'name': 'Air Freight', 'description': 'Fast air freight and express delivery.'},
    {'slug': 'sea-freight', 'name': 'Sea Freight', 'description': 'Cost-effective sea freight and ocean cargo.'},
    {'slug': 'rail-freight', 'name': 'Rail Freight', 'description': 'Efficient rail freight and intermodal.'},
    {'slug': 'customs-clearance', 'name': 'Customs Clearance', 'description': 'Professional customs clearance services.'},
    {'slug': 'courier-services', 'name': 'Courier Services', 'description': 'Door-to-door courier and parcel delivery.'},
]


class Command(BaseCommand):
    help = 'Seed initial Service records (idempotent).'

    def add_arguments(self, parser):
        parser.add_argument('--dry-run', action='store_true', help='Show what would be created without writing.')

    def handle(self, *args, **options):
        dry_run = options.get('dry_run', False)
        created = 0
        skipped = 0

        for svc_data in INITIAL_SERVICES:
            slug = svc_data['slug']
            if Service.objects.filter(slug=slug).exists():
                skipped += 1
                if options.get('verbosity', 1) >= 2:
                    self.stdout.write(f'Skipped (exists): {slug}')
                continue

            if dry_run:
                self.stdout.write(self.style.WARNING(f'Would create: {slug}'))
                created += 1
                continue

            service = Service.objects.create(
                name=svc_data['name'],
                description=svc_data['description'],
                slug=slug,
                active=True,
            )
            ServiceTranslation.objects.create(
                service=service,
                language='en',
                name=svc_data['name'],
                description=svc_data['description'],
            )
            created += 1
            self.stdout.write(self.style.SUCCESS(f'Created: {slug}'))

        msg = f'Created {created}, skipped {skipped}.'
        if dry_run:
            self.stdout.write(self.style.WARNING(f'[DRY RUN] {msg}'))
        else:
            self.stdout.write(self.style.SUCCESS(msg))
