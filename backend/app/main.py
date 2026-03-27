from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
from core.config import settings
from routes.word_routes import router as word_router
# Khởi tạo FastAPI
app = FastAPI(
    title="Flashcard HSK API",
    description="Backend for the React Flashcard Application",
    version="1.0.0"
)

# Cấu hình CORS cho frontend React
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"], # Cổng mặc định của Vite
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(word_router)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host=settings.HOST, port=settings.PORT, reload=False, log_level="info")
