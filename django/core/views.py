import os

from django.http import HttpResponse, JsonResponse

from .models import Visit


def index(request):
    Visit.objects.create(path=request.path)
    return JsonResponse(
        {
            "message": "Hello from Django on Rebasable",
            "service": os.environ.get("REBASABLE_SERVICE_NAME"),
            "visits": Visit.objects.count(),
            "database": "postgres" if os.environ.get("DATABASE_URL", "").startswith("postgres") else "sqlite",
        }
    )


def healthz(request):
    return HttpResponse("ok", content_type="text/plain")
