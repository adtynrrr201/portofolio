from django.http import JsonResponse
from rest_framework import viewsets, mixins, status
from rest_framework.decorators import api_view
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from .exceptions import ResourceNotFound, ValidationError
from .models import ContactMessage, Project
from .serializers import ContactMessageSerializer, ProjectSerializer


@api_view(['GET'])
def health_check(request):
    return JsonResponse({"status": "healthy"})


class ProjectViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Project.objects.order_by('-id')
    serializer_class = ProjectSerializer
    permission_classes = [AllowAny]

    def get_object(self):
        try:
            return super().get_object()
        except Exception:
            raise ResourceNotFound(detail='Project not found')


class ContactMessageViewSet(mixins.CreateModelMixin, viewsets.GenericViewSet):
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer
    permission_classes = [AllowAny]

    def create(self, request, *args, **kwargs):
        try:
            serializer = self.get_serializer(data=request.data)
            serializer.is_valid(raise_exception=True)
            self.perform_create(serializer)
            return Response(
                {'message': 'Message sent successfully', 'data': serializer.data},
                status=status.HTTP_201_CREATED,
            )
        except DjangoValidationError as e:
            raise ValidationError(detail=str(e))
        except Exception as e:
            raise ValidationError(detail='Failed to send message')