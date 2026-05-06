import re

from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth import authenticate

from .models import Application, Job
from .serializers import ApplicationSerializer, JobSerializer, RegisterSerializer


# -------------------- HELLO API --------------------
@api_view(['GET'])
def hello_api(request):
    return Response({"message": "Hello from Django API"})


# -------------------- REGISTER --------------------
@api_view(['POST'])
def register_user(request):
    serializer = RegisterSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(
            {"message": "User Register Successfully!"},
            status=status.HTTP_201_CREATED
        )
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# -------------------- LOGIN --------------------
@api_view(['POST'])
def basic_login(request):
    username = request.data.get('username')
    password = request.data.get('password')

    user = authenticate(username=username, password=password)

    if user:
        return Response({
            "user_id": user.id,
            "username": user.username,
            "message": "Login Successful"
        })

    return Response(
        {"message": "Invalid Credentials"},
        status=status.HTTP_400_BAD_REQUEST
    )


# -------------------- JOB LIST --------------------
@api_view(['GET'])
def job_list(request):
    jobs = Job.objects.all()
    serializer = JobSerializer(jobs, many=True)
    return Response(serializer.data)


# -------------------- APPLY JOB --------------------
@api_view(['POST'])
def apply_job(request):
    serializer = ApplicationSerializer(data=request.data)

    job_id = request.data.get("job")
    applicant_id = request.data.get("applicant")

    if Application.objects.filter(job_id=job_id, applicant_id=applicant_id).exists():
        return Response(
            {"message": "You've already applied for this job"},
            status=status.HTTP_400_BAD_REQUEST
        )

    if serializer.is_valid():
        serializer.save()
        return Response({"message": "Application Submitted"})

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# -------------------- MATCH RESUME --------------------
@api_view(['POST'])
def match_resume_view(request):

    resume = request.data.get("resume", "").lower()
    job_desc = request.data.get("job_desc", "").lower()

    if not resume or not job_desc:
        return Response(
            {"error": "Both resume and job description required"},
            status=status.HTTP_400_BAD_REQUEST
        )

    # ---------------- SKILL DATABASE ----------------
    SKILLS_DB = {
        "react", "javascript", "html", "css", "django",
        "python", "git", "github", "mysql", "api",
        "rest", "ui", "ux", "responsive"
    }

    # ---------------- KEYWORD EXTRACTION ----------------
    def extract_keywords(text):
        words = re.findall(r'\b[a-zA-Z]+\b', text)
        words = [w.lower() for w in words]
        return set(w for w in words if w in SKILLS_DB)

    resume_keywords = extract_keywords(resume)
    job_keywords = extract_keywords(job_desc)

    matched = resume_keywords & job_keywords
    missing = job_keywords - resume_keywords

    # ---------------- SCORE ----------------
    score = int((len(matched) / len(job_keywords)) * 100) if job_keywords else 0

    # ---------------- SUGGESTIONS ----------------
    suggestions = []

    if score < 60:
        suggestions.append("Improve skill alignment with job description keywords.")

    if missing:
        suggestions.append(
            "Add missing skills like: " + ", ".join(list(missing)[:5])
        )

    # ---------------- ROLE DETECTION ----------------
    if "full stack" in job_desc:
        role = "Full Stack Developer"
        role_skills = {"react", "django", "api", "javascript", "mysql"}

    elif "backend" in job_desc:
        role = "Backend Developer"
        role_skills = {"django", "python", "api", "mysql", "rest"}

    elif "ui" in job_desc or "ux" in job_desc:
        role = "UI/UX Developer"
        role_skills = {"ui", "ux", "html", "css", "figma"}

    else:
        role = "Frontend Developer"
        role_skills = {"react", "javascript", "html", "css", "ui", "ux"}

    matched_role_skills = list(matched & role_skills)

    if not matched_role_skills:
        matched_role_skills = list(matched)[:5]

    # ---------------- SUMMARY ----------------
    improved_summary = f"""
{role} with strong experience in {", ".join(matched_role_skills)}.

Proven ability to build responsive and scalable applications aligned with job requirements.

Skilled in modern web development practices, API integration, and collaborative team environments.
"""

    # ---------------- RESPONSE ----------------
    return Response({
        "score": score,
        "matched_keywords": list(matched),
        "missing_keywords": list(missing),
        "suggestions": suggestions,
        "role_detected": role,
        "improved_summary": improved_summary.strip()
    })

    # -------------------- MY APPLICATIONS --------------------
@api_view(['GET'])
def my_applications(request):
    user_id = request.GET.get("user_id")

    if not user_id:
        return Response(
            {"error": "User ID required"},
            status=status.HTTP_400_BAD_REQUEST
        )

    # get applications of that user
    applications = Application.objects.filter(applicant_id=user_id)

    # get job IDs
    job_ids = [app.job_id for app in applications]

    # get those jobs
    jobs = Job.objects.filter(id__in=job_ids)

    serializer = JobSerializer(jobs, many=True)

    return Response(serializer.data)