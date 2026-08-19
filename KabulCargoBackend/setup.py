"""
Setup script for initial database population
Run: python setup.py
"""
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from apps.core.models import Company

def create_company_settings():
    """Create default company settings"""
    company, created = Company.objects.get_or_create(
        id=1,
        defaults={
            'name': 'Kabul Cargo Logistics',
            'description': 'Leading logistics and freight forwarding company',
            'vision': 'To become the most trusted logistics partner in the region',
            'mission': 'Providing reliable, efficient, and cost-effective logistics solutions',
            'founded_year': 2010,
            'certifications': 'ISO 9001:2015, IATA, FIATA',
            'memberships': 'WCA, IFLN, JC Trans'
        }
    )
    if created:
        print("✓ Company settings created successfully")
    else:
        print("✓ Company settings already exist")

if __name__ == '__main__':
    print("Setting up initial data...")
    create_company_settings()
    print("\nSetup complete!")
