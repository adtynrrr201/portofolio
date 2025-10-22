from django.core.management.base import BaseCommand
from portfolio.api.models import Project

class Command(BaseCommand):
    help = 'Populates the database with initial project data.'

    def handle(self, *args, **options):
        self.stdout.write('Deleting existing project data...')
        Project.objects.all().delete()

        projects_data = [
            {
                "title": "WeatherNow",
                "description": "Simple weather app using OpenWeatherMap API with search and caching.",
                "image": "https://picsum.photos/seed/weather/600/400",
                "demo_url": "https://example.com/weathernow",
                "repo_url": "https://github.com/yourname/weathernow"
            },
            {
                "title": "TaskFlow",
                "description": "Kanban-style task board with drag-and-drop and filters.",
                "image": "https://picsum.photos/seed/tasks/600/400",
                "demo_url": "https://example.com/taskflow",
                "repo_url": "https://github.com/yourname/taskflow"
            },
            {
                "title": "Movie Explorer",
                "description": "Browse trending movies, details, and favorites using TMDB.",
                "image": "https://picsum.photos/seed/movies/600/400",
                "demo_url": "https://example.com/movie-explorer",
                "repo_url": "https://github.com/yourname/movie-explorer"
            }
        ]

        self.stdout.write('Creating new project data...')
        for project_data in projects_data:
            Project.objects.create(**project_data)

        self.stdout.write(self.style.SUCCESS('Successfully populated the database with project data.'))
