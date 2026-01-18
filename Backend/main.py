import os
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

app = FastAPI()

# Configuración de rutas
# Obtenemos la ruta base del proyecto (carpeta EdvynKaris_Web)
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FRONTEND_DIR = os.path.join(BASE_DIR, "Frontend")

# Montamos la carpeta Frontend como archivos estáticos (útil para futuros CSS/JS)
app.mount("/static", StaticFiles(directory=FRONTEND_DIR), name="static")

@app.get("/")
async def read_root():
    # Servimos el archivo index.html directamente
    return FileResponse(os.path.join(FRONTEND_DIR, "index.html"))