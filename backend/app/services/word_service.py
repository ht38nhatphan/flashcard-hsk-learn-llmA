from utils.file_loader import load_json
import random

DATA_PATH = "data/data.json"

def get_all_words():
    return load_json(DATA_PATH)

def get_words_by_level(level: int):
    data = get_all_words()
    return [w for w in data if w["level"] == level]

def get_random_word():
    data = get_all_words()
    return random.choice(data)

def search_word(query: str):
    data = get_all_words()
    return [w for w in data if query in w["hanzi"]]