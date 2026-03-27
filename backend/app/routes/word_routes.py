from fastapi import APIRouter
from typing import List
from models.word import Word
from services.word_service import *

router = APIRouter(prefix="/cards", tags=["Flashcards"])

@router.get("/", response_model=List[Word])
def get_cards():
    return get_all_words()

@router.get("/level/{level}", response_model=List[Word])
def get_by_level(level: int):
    return get_words_by_level(level)

@router.get("/random", response_model=Word)
def random_card():
    return get_random_word()

@router.get("/search")
def search(q: str):
    return search_word(q)