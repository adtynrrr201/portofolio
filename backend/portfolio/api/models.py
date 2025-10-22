from django.db import models
from django.core.exceptions import ValidationError
from django.utils.translation import gettext_lazy as _
import re

def validate_tag_list(value):
    if not isinstance(value, list):
        raise ValidationError(_('Tags must be a list'))
    if not all(isinstance(tag, str) for tag in value):
        raise ValidationError(_('All tags must be strings'))
    if not all(re.match(r'^[a-zA-Z0-9-]+$', tag) for tag in value):
        raise ValidationError(_('Tags can only contain letters, numbers, and hyphens'))

class TimestampedModel(models.Model):
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True

class Project(TimestampedModel):
    title = models.CharField(max_length=200)
    description = models.TextField()
    demo_url = models.URLField(blank=True)
    repo_url = models.URLField(blank=True)
    image = models.URLField(blank=True)
    tags = models.JSONField(
        default=list,
        blank=True,
        validators=[validate_tag_list]
    )
    is_featured = models.BooleanField(default=False)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', '-created_at']
        indexes = [
            models.Index(fields=['is_featured']),
            models.Index(fields=['order']),
        ]

    def __str__(self):
        return self.title

    def clean(self):
        if not self.demo_url and not self.repo_url:
            raise ValidationError(_('At least one URL (demo or repo) must be provided'))

class ContactMessage(TimestampedModel):
    name = models.CharField(max_length=120)
    email = models.EmailField()
    message = models.TextField()
    is_read = models.BooleanField(default=False)
    responded_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['is_read']),
            models.Index(fields=['responded_at']),
        ]

    def __str__(self):
        return f"{self.name} <{self.email}>"