from flask import Flask
from flask_cors import CORS
import psycopg2
import os

app = Flask(__name__)
CORS(app) # Allows React to talk to this API

@app.route('/')
def hello():
    try:
        # Matches your docker-compose environment variable
        conn = psycopg2.connect(os.environ.get('DATABASE_URL'))
        return {"status": "success", "message": "Connected to Postgres from Python!"}
    except Exception as e:
        return {"status": "error", "message": str(e)}, 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
