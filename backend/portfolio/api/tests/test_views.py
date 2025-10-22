from django.test import TestCase
from django.urls import reverse
from rest_framework import status


class ProjectViewSetTestCase(TestCase):
    def test_get_projects_list(self):
        """Test that we can get the list of projects."""
        url = reverse('project-list')
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
