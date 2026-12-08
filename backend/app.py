# RetailPulse backend: Flask connects the website to MySQL
from flask import Flask, jsonify, request
import mysql.connector

app = Flask(__name__)

# EDIT: your MySQL details
config = {"host": "localhost", "user": "root", "password": "YOUR_MYSQL_PASSWORD", "database": "retailpulse"}


def run_query(sql):
    conn = mysql.connector.connect(**config)
    cursor = conn.cursor()
    cursor.execute(sql)
    columns = [col[0] for col in cursor.description]
    rows = [[str(v) for v in row] for row in cursor.fetchmany(200)]
    conn.close()
    return {"columns": columns, "rows": rows}


@app.after_request
def allow_website(response):          # lets the website call this backend
    response.headers["Access-Control-Allow-Origin"] = "*"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type"
    return response


@app.route("/api/stats")
def stats():
    sql = ("SELECT 'country' AS table_name, COUNT(*) AS total_rows FROM country "
           "UNION ALL SELECT 'customer', COUNT(*) FROM customer "
           "UNION ALL SELECT 'product', COUNT(*) FROM product "
           "UNION ALL SELECT 'invoice', COUNT(*) FROM invoice "
           "UNION ALL SELECT 'invoice_item', COUNT(*) FROM invoice_item")
    return jsonify(run_query(sql))


@app.route("/api/query", methods=["POST"])
def query():
    sql = request.get_json().get("sql", "").strip().rstrip(";")
    if not sql.lower().startswith("select"):      # only SELECT is allowed
        return jsonify({"error": "Only SELECT queries are allowed."})
    try:
        return jsonify(run_query(sql))
    except Exception as e:
        return jsonify({"error": str(e)})


app.run(port=5000)
