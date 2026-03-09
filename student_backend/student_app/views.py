from django.shortcuts import render
from student_app.models import StudentDb
from student_app.serializers import StudentSerializer
from rest_framework import viewsets
# Create your views here.


class StudentViewSet(viewsets.ModelViewSet):

    serializer_class = StudentSerializer
    queryset = StudentDb.objects.all()
    model = StudentDb

