from student_app.models import *
from rest_framework import serializers

class StudentSerializer(serializers.ModelSerializer):

    class Meta:
        model = StudentDb
        fields = "__all__"
        read_only_fields = ['id',]
