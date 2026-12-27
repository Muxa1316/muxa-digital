from flask import Flask, request, jsonify
from flask_cors import CORS
from itsdangerous import URLSafeTimedSerializer, BadSignature, SignatureExpired
from datetime import datetime, timezone
from pathlib import Path
from threading import Lock
import os
import uuid
import json
import requests

from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

BOT_TOKEN = os.getenv("BOT_TOKEN")
CHAT_ID = os.getenv("CHAT_ID")

ADMIN_PASSWORD = os.getenv("ADMIN_PASSWORD")
ADMIN_SECRET_KEY = os.getenv("ADMIN_SECRET_KEY")

ORDERS_FILE = Path(os.getenv("ORDERS_FILE", "orders.json"))
orders_lock = Lock()

serializer = URLSafeTimedSerializer(ADMIN_SECRET_KEY or "temporary-key")


def load_orders():
    with orders_lock:
        if not ORDERS_FILE.exists():
            return []

        try:
            with ORDERS_FILE.open("r", encoding="utf-8") as file:
                return json.load(file)
        except (json.JSONDecodeError, OSError):
            app.logger.exception("Не удалось прочитать файл заявок")
            return []


def save_orders(orders):
    with orders_lock:
        temp_file = ORDERS_FILE.with_suffix(".tmp")

        with temp_file.open("w", encoding="utf-8") as file:
            json.dump(orders, file, ensure_ascii=False, indent=4)

        temp_file.replace(ORDERS_FILE)


def admin_required():
    auth_header = request.headers.get("Authorization", "")

    if not auth_header.startswith("Bearer "):
        return False

    token = auth_header.split(" ", 1)[1]

    try:
        data = serializer.loads(token, max_age=43200)
        return data.get("admin") is True
    except (BadSignature, SignatureExpired):
        return False


@app.route("/")
def home():
    return "MUXA DIGITAL API is running."


@app.route("/health")
def health():
    return jsonify({"status": "ok"})


# СОЗДАНИЕ ЗАЯВКИ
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

    order = {
        "id": str(uuid.uuid4()),
        "name": name,
        "contact": contact,
        "service": service,
        "description": description,
        "status": "new",
        "created_at": datetime.now(timezone.utc).isoformat()
    }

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

        orders = load_orders()
        orders.insert(0, order)
        save_orders(orders)

        return jsonify({
            "success": True,
            "message": "Заявка отправлена!"
        })

    except Exception:
        app.logger.exception("Ошибка обработки заявки")
        return jsonify({
            "success": False,
            "message": "Не удалось отправить заявку"
        }), 502


# ВХОД В АДМИН-ПАНЕЛЬ
@app.route("/api/admin/login", methods=["POST"])
def admin_login():
    data = request.get_json(silent=True) or {}
    password = str(data.get("password", ""))

    if not ADMIN_PASSWORD or not ADMIN_SECRET_KEY:
        return jsonify({
            "success": False,
            "message": "Админ-панель не настроена на сервере"
        }), 503

    if password != ADMIN_PASSWORD:
        return jsonify({
            "success": False,
            "message": "Неверный пароль"
        }), 401

    token = serializer.dumps({"admin": True})

    return jsonify({
        "success": True,
        "token": token
    })


# ПОЛУЧЕНИЕ ВСЕХ ЗАЯВОК
@app.route("/api/admin/orders", methods=["GET"])
def get_orders():
    if not admin_required():
        return jsonify({
            "success": False,
            "message": "Нет доступа"
        }), 401

    orders = load_orders()

    return jsonify({
        "success": True,
        "orders": orders
    })


# ИЗМЕНЕНИЕ СТАТУСА ЗАЯВКИ
@app.route("/api/admin/orders/<order_id>", methods=["PATCH"])
def update_order(order_id):
    if not admin_required():
        return jsonify({
            "success": False,
            "message": "Нет доступа"
        }), 401

    data = request.get_json(silent=True) or {}
    status = str(data.get("status", "")).strip()

    allowed_statuses = [
        "new",
        "in_progress",
        "done",
        "cancelled"
    ]

    if status not in allowed_statuses:
        return jsonify({
            "success": False,
            "message": "Неверный статус"
        }), 400

    orders = load_orders()

    for order in orders:
        if order["id"] == order_id:
            order["status"] = status
            save_orders(orders)

            return jsonify({
                "success": True,
                "message": "Статус обновлён"
            })

    return jsonify({
        "success": False,
        "message": "Заявка не найдена"
    }), 404


# УДАЛЕНИЕ ЗАЯВКИ
@app.route("/api/admin/orders/<order_id>", methods=["DELETE"])
def delete_order(order_id):
    if not admin_required():
        return jsonify({
            "success": False,
            "message": "Нет доступа"
        }), 401

    orders = load_orders()
    updated_orders = [
        order for order in orders
        if order["id"] != order_id
    ]

    if len(updated_orders) == len(orders):
        return jsonify({
            "success": False,
            "message": "Заявка не найдена"
        }), 404

    save_orders(updated_orders)

    return jsonify({
        "success": True,
        "message": "Заявка удалена"
    })


if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5000,
        debug=False
    )
