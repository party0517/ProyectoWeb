from flask import Flask, jsonify, request
from flask_cors import CORS
import sqlite3

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}}) 

def init_db():
    conn = sqlite3.connect('tienda.db')
    cursor = conn.cursor()
    cursor.execute('''CREATE TABLE IF NOT EXISTS inventario 
                      (id INTEGER PRIMARY KEY AUTOINCREMENT, nombre TEXT, categoria TEXT)''')
    conn.commit()
    conn.close()

@app.route('/api/datos-grafica', methods=['GET'])
def get_grafica():
    datos = [
        {"producto": "Refrescos", "ventas": 45},
        {"producto": "Botanas", "ventas": 32},
        {"producto": "Lácteos", "ventas": 60},
        {"producto": "Panadería", "ventas": 25}
    ]
    return jsonify(datos)

@app.route('/api/guardar-producto', methods=['POST'])
def guardar_producto():
    try:
        data = request.get_json()
        nombre = data.get('name')
        categoria = data.get('type')

        if nombre and categoria:
            conn = sqlite3.connect('tienda.db')
            cursor = conn.cursor()
            cursor.execute("INSERT INTO inventario (nombre, categoria) VALUES (?, ?)", (nombre, categoria))
            conn.commit()
            conn.close()
            return jsonify({"status": "éxito", "mensaje": "Producto guardado correctamente"}), 201
        return jsonify({"status": "error", "mensaje": "Datos incompletos"}), 400
    except Exception as e:
        return jsonify({"status": "error", "mensaje": str(e)}), 500

if __name__ == '__main__':
    init_db()
    app.run(debug=True, port=5000)