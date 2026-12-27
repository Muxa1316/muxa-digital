from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import requests
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

BOT_TOKEN = os.getenv("BOT_TOKEN")
CHAT_ID = os.getenv("CHAT_ID")


@app.route("/")
def home():
    return "MUXA DIGITAL API is running."


@app.route("/health")
def health():
    return jsonify({"status": "ok"})


@app.route("/api/order", methods=["POST"])
def create_order():
    data = request.get_json(silent=True) or {}

    name = str(data.get("name", "")).strip()
    contact = str(data.get("contact", "")).strip()
    service = str(data.get("service", "")).strip()
    description = str(data.get("description", "")).strip()

    if not all([name, contact, service, description]):
        return jsonify({
            "success": False,
            "message": "Заполните все поля"
        }), 400

    if not BOT_TOKEN or not CHAT_ID:
        return jsonify({
            "success": False,
            "message": "Сервер не настроен"
        }), 500

    message = (
        "НОВАЯ ЗАЯВКА — MUXA DIGITAL\n\n"
        f"Имя: {name}\n"
        f"Контакт: {contact}\n"
        f"Услуга: {service}\n"
        f"Описание: {description}"
    )

    try:
        response = requests.post(
            f"https://api.telegram.org/bot{BOT_TOKEN}/sendMessage",
            json={
                "chat_id": CHAT_ID,
                "text": message
            },
            timeout=15
        )

        response.raise_for_status()

        if not response.json().get("ok"):
            raise RuntimeError("Telegram не принял сообщение")

        return jsonify({
            "success": True,
            "message": "Заявка отправлена!"
        })

    except Exception:
        app.logger.exception("Ошибка отправки заявки")
        return jsonify({
            "success": False,
            "message": "Не удалось отправить заявку"
        }), 502


if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5000,
        debug=False
    )