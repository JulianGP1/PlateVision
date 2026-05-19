from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware

import cv2
import numpy as np
import easyocr
import re
from datetime import datetime

app = FastAPI()

# =========================
# CORS
# =========================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =========================
# OCR
# =========================

reader = easyocr.Reader(['en'])

# =========================
# Base de datos temporal
# =========================

detected_plates = []

# =========================
# Home
# =========================

@app.get("/")
def root():
    return {
        "message": "PlateVision API"
    }

# =========================
# Historial
# =========================

@app.get("/plates")
def get_plates():
    return detected_plates

# =========================
# Detección
# =========================

@app.post("/detect")
async def detect_plate(file: UploadFile = File(...)):

    contents = await file.read()

    npimg = np.frombuffer(contents, np.uint8)

    img = cv2.imdecode(npimg, cv2.IMREAD_COLOR)

    if img is None:
        return {"plates": []}

    # =========================
    # PREPROCESAMIENTO
    # =========================

    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

    blur = cv2.bilateralFilter(gray, 11, 17, 17)

    edges = cv2.Canny(blur, 30, 200)

    # =========================
    # CONTORNOS
    # =========================

    contours, _ = cv2.findContours(
        edges,
        cv2.RETR_TREE,
        cv2.CHAIN_APPROX_SIMPLE
    )

    contours = sorted(
        contours,
        key=cv2.contourArea,
        reverse=True
    )[:15]

    plate = None

    for contour in contours:

        perimeter = cv2.arcLength(contour, True)

        approx = cv2.approxPolyDP(
            contour,
            0.018 * perimeter,
            True
        )

        if len(approx) == 4:

            x, y, w, h = cv2.boundingRect(approx)

            ratio = w / h

            if 2 < ratio < 6:

                area = w * h

                if area > 2000:

                    plate = img[y:y+h, x:x+w]

                    break

    # =========================
    # OCR
    # =========================

    detected_text = []

    if plate is not None:

        results = reader.readtext(plate)

        for result in results:

            text = result[1]

            confidence = result[2]

            if confidence > 0.4:

                # Limpiar texto
                clean_text = re.sub(
                    r'[^A-Z0-9]',
                    '',
                    text.upper()
                )

                # Filtrar longitud típica
                if 5 <= len(clean_text) <= 10:

                    detected_text.append(clean_text)

                    # Guardar historial
                    detected_plates.append({
                        "plate": clean_text,
                        "time": datetime.now().strftime("%H:%M:%S")
                    })

    return {
        "plates": detected_text
    }