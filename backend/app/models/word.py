from pydantic import BaseModel

class Word(BaseModel):
    hanzi: str
    pinyin: str
    meaningEn: str
    meaningVi: str
    level: int