from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import UserProfile
from .serializers import UserProfileSerializer

class UserProfileViewSet(viewsets.ModelViewSet):
    queryset = UserProfile.objects.all()
    serializer_class = UserProfileSerializer

    @action(detail=True, methods=['post'])
    def upload_audio(self, request, pk=None):
        user = self.get_object()
        file_obj = request.FILES.get('audio')
        if not file_obj:
            return Response({'detail':'No file'}, status=400)
        user.audio.save(file_obj.name, file_obj, save=True)
        return Response(self.get_serializer(user).data)
