import os
from pathlib import Path
from dotenv import load_dotenv
BASE_DIR=Path(__file__).resolve().parent.parent
load_dotenv(BASE_DIR/".env")
DEBUG=os.getenv("DEBUG","1")=="1"
SECRET_KEY=os.getenv("DJANGO_SECRET_KEY","development-only-codepulse-change-production")
if not DEBUG and (len(SECRET_KEY)<40 or "replace-with" in SECRET_KEY or "development-only" in SECRET_KEY):
    raise RuntimeError("Set a strong DJANGO_SECRET_KEY for deployment")
ALLOWED_HOSTS=os.getenv("ALLOWED_HOSTS","localhost,127.0.0.1").split(",")
INSTALLED_APPS=["django.contrib.admin","django.contrib.auth","django.contrib.contenttypes","django.contrib.sessions","django.contrib.messages","django.contrib.staticfiles","corsheaders","rest_framework","rest_framework.authtoken","core"]
MIDDLEWARE=["django.middleware.security.SecurityMiddleware","corsheaders.middleware.CorsMiddleware","django.contrib.sessions.middleware.SessionMiddleware","django.middleware.common.CommonMiddleware","django.middleware.csrf.CsrfViewMiddleware","django.contrib.auth.middleware.AuthenticationMiddleware","django.contrib.messages.middleware.MessageMiddleware","django.middleware.clickjacking.XFrameOptionsMiddleware"]
ROOT_URLCONF="codepulse.urls"
TEMPLATES=[{"BACKEND":"django.template.backends.django.DjangoTemplates","DIRS":[],"APP_DIRS":True,"OPTIONS":{"context_processors":["django.template.context_processors.request","django.contrib.auth.context_processors.auth","django.contrib.messages.context_processors.messages"]}}]
WSGI_APPLICATION="codepulse.wsgi.application"
if os.getenv("DB_ENGINE","sqlite")=="mysql":
    DATABASES={"default":{"ENGINE":"django.db.backends.mysql","NAME":os.getenv("MYSQL_DATABASE","codepulse"),"USER":os.getenv("MYSQL_USER","codepulse"),"PASSWORD":os.getenv("MYSQL_PASSWORD",""),"HOST":os.getenv("MYSQL_HOST","127.0.0.1"),"PORT":os.getenv("MYSQL_PORT","3306"),"OPTIONS":{"charset":"utf8mb4","init_command":"SET sql_mode='STRICT_TRANS_TABLES'"}}}
else:
    DATABASES={"default":{"ENGINE":"django.db.backends.sqlite3","NAME":BASE_DIR/"db.sqlite3"}}
AUTH_USER_MODEL="core.User"
AUTH_PASSWORD_VALIDATORS=[{"NAME":f"django.contrib.auth.password_validation.{x}"} for x in ["UserAttributeSimilarityValidator","MinimumLengthValidator","CommonPasswordValidator","NumericPasswordValidator"]]
LANGUAGE_CODE="en-us"
TIME_ZONE="Asia/Kolkata"
USE_I18N=True
USE_TZ=True
STATIC_URL="static/"
DEFAULT_AUTO_FIELD="django.db.models.BigAutoField"
CORS_ALLOWED_ORIGINS=os.getenv("CORS_ALLOWED_ORIGINS","http://localhost:5173,http://127.0.0.1:5173").split(",")
REST_FRAMEWORK={"DEFAULT_AUTHENTICATION_CLASSES":["rest_framework.authentication.TokenAuthentication"],"DEFAULT_PERMISSION_CLASSES":["rest_framework.permissions.IsAuthenticated"],"DEFAULT_THROTTLE_CLASSES":["rest_framework.throttling.AnonRateThrottle","rest_framework.throttling.UserRateThrottle"],"DEFAULT_THROTTLE_RATES":{"anon":"30/min","user":"240/min","auth":"10/min","execute":"12/min"},"TEST_REQUEST_DEFAULT_FORMAT":"json"}
JUDGE0_URL=os.getenv("JUDGE0_URL","").rstrip("/")
JUDGE0_AUTH_HEADER=os.getenv("JUDGE0_AUTH_HEADER","X-Auth-Token")
JUDGE0_AUTH_TOKEN=os.getenv("JUDGE0_AUTH_TOKEN","")
JUDGE0_LANGUAGE_IDS={"Python":int(os.getenv("JUDGE0_PYTHON_ID","71")),"Java":int(os.getenv("JUDGE0_JAVA_ID","62")),"C":int(os.getenv("JUDGE0_C_ID","50"))}
ML_MODEL_PATH=BASE_DIR/os.getenv("ML_MODEL_PATH","artifacts/skill_model.joblib")
DATA_UPLOAD_MAX_MEMORY_SIZE=1024*1024
SESSION_COOKIE_SECURE=not DEBUG
CSRF_COOKIE_SECURE=not DEBUG
SECURE_CONTENT_TYPE_NOSNIFF=True
AI_API_URL=os.getenv("AI_API_URL","")
AI_API_KEY=os.getenv("AI_API_KEY","")
AI_MODEL=os.getenv("AI_MODEL","")
