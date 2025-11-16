from django.db import models

class UserProfile(models.Model):
    name = models.CharField(max_length=200)
    email = models.EmailField(unique=True)
    bio = models.TextField(blank=True)
    audio = models.FileField(upload_to='user_audios/', null=True, blank=True)

    def __str__(self):
        return self.name
