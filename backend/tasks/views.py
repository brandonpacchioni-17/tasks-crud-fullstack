from django.shortcuts import render

# Create your views here.

from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.views.decorators.csrf import csrf_exempt
from .models import Task

@csrf_exempt
@api_view(['GET', 'POST'])
def tasks_list(request):

    if request.method == 'GET':
        tasks = list(Task.objects.values())
        return Response(tasks)

    if request.method == 'POST':
        title = request.data.get('title')
        task = Task.objects.create(title=title)
        return Response({'id': task.id, 'title': task.title})