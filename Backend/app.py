from flask import Flask
from flask_cors import CORS
import mysql.connector

app = Flask(__name__)
CORS(app)

# MySQL Connection
db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="root",
    database="scms"
)

cursor = db.cursor()

# @app.route("/")
# def home():
#     return {"message": "SCMS Backend Running"}

# @app.route("/test-db")
# def test_db():
#     return {"message": "MySQL Connected Successfully"}

from flask import request

@app.route("/register", methods=["POST"])
def register():
    data = request.get_json()

    fullname = data["fullname"]
    email = data["email"]
    phone = data["phone"]
    password = data["password"]

    query = """
    INSERT INTO users(fullname, email, phone, password)
    VALUES (%s, %s, %s, %s)
    """

    values = (fullname, email, phone, password)

    cursor.execute(query, values)
    db.commit()

    return {"message": "User Registered Successfully"}

@app.route("/login", methods=["POST"])
def login():
    data = request.get_json()

    print(data)

    email = data["email"]
    password = data["password"]

    query = """
    SELECT * FROM users
    WHERE email=%s AND password=%s
    """

    cursor.execute(query, (email, password))

    user = cursor.fetchone()

    print(user)

    if user:
        return {
    "success": True,
    "message": "Login Successful",
    "user": {
        "id": user[0],
        "fullname": user[1],
        "email": user[2]
    }
}

    return {
        "success": False,
        "message": "Invalid Email or Password"
    }

@app.route("/complaints", methods=["POST"])
def create_complaint():

    data = request.get_json()

    query = """
    INSERT INTO complaints
    (title, category, description, location, priority, user_id)
    VALUES (%s, %s, %s, %s, %s, %s)
    """

    values = (
        data["title"],
        data["category"],
        data["description"],
        data["location"],
        data["priority"],
        data["user_id"]
    )

    cursor.execute(query, values)
    db.commit()

    return {
        "success": True,
        "message": "Complaint Submitted Successfully"
    }

@app.route("/complaints", methods=["GET"])
def get_complaints():

    cursor.execute("SELECT * FROM complaints")

    complaints = cursor.fetchall()

    result = []

    for complaint in complaints:
        result.append({
            "id": complaint[0],
            "title": complaint[1],
            "category": complaint[2],
            "description": complaint[3],
            "location": complaint[4],
            "priority": complaint[5],
            "status": complaint[6]
        })

    return result

@app.route("/mycomplaints/<int:user_id>", methods=["GET"])
def my_complaints(user_id):

    cursor.execute(
        "SELECT * FROM complaints WHERE user_id=%s",
        (user_id,)
    )

    complaints = cursor.fetchall()

    result = []

    for complaint in complaints:
        result.append({
            "id": complaint[0],
            "title": complaint[1],
            "category": complaint[2],
            "description": complaint[3],
            "location": complaint[4],
            "priority": complaint[5],
            "status": complaint[6]
        })

    return result

@app.route("/complaints/<int:id>", methods=["PUT"])
def update_complaint(id):

    data = request.get_json()

    status = data["status"]

    query = """
    UPDATE complaints
    SET status=%s
    WHERE id=%s
    """

    cursor.execute(query, (status, id))
    db.commit()

    return {
        "success": True,
        "message": "Status Updated"
    }

@app.route("/dashboard-stats", methods=["GET"])
def dashboard_stats():

    cursor.execute("SELECT COUNT(*) FROM complaints")
    total = cursor.fetchone()[0]

    cursor.execute("SELECT COUNT(*) FROM complaints WHERE status='Pending'")
    pending = cursor.fetchone()[0]

    cursor.execute("SELECT COUNT(*) FROM complaints WHERE status='In Progress'")
    inprogress = cursor.fetchone()[0]

    cursor.execute("SELECT COUNT(*) FROM complaints WHERE status='Resolved'")
    resolved = cursor.fetchone()[0]

    return {
        "total": total,
        "pending": pending,
        "inprogress": inprogress,
        "resolved": resolved
    }

if __name__ == "__main__":
    app.run(debug=True)