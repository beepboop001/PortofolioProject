from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from flask_sqlalchemy import SQLAlchemy
import psycopg2
import socket
import pyotp
import time
from dotenv import load_dotenv
from flask import send_file
from flask_cors import cross_origin

app = Flask(__name__)
CORS(app)

load_dotenv()

app.config["SQLALCHEMY_DATABASE_URI"] = os.environ["CONNECTION_STRING"]

app.config["SQLALCHEMY_ENGINE_OPTIONS"] = {
    "connect_args": {
        "sslmode": "require",
    }
}


db = SQLAlchemy(app)


# Database model for users table
class User(db.Model):
    __tablename__ = "users"  # table name

    uid = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(120), unique=True, nullable=False)
    password = db.Column(db.String(120), nullable=False)
    email = db.Column(db.String(120), nullable=False)
    OTP = db.Column(db.String(32), nullable=True)

# Define the /login route
@app.route("/login", methods=["POST", "OPTIONS"])
def login():

    # Handles CORS preflight request.
    if request.method == "OPTIONS":
        return jsonify({"status": "OK"}), 200

    # parse incoming request if empty return error
    data = request.get_json(silent=True)
    if data is None:
        return jsonify({"error": "Request must be JSON"}), 415

    #set username and password from JSON
    username = data.get("username")
    password = data.get("password")
    otp = data.get("otp")

    user = User.query.filter_by(username=username).first()

    #checks if user exists.
    if user is None:
        return jsonify({"success": False, "message": "User not found"}), 404
    #checks if user password matches db password.
    if user.password != password:
        return jsonify({"success": False, "message": "Incorrect password"}), 401

    # TOTP verification
    totp = pyotp.TOTP(user.OTP)
    if not totp.verify(otp):
        return jsonify({"success": False, "message": "Invalid OTP"}), 401

    return jsonify({"success": True, "message": "Login successful"}), 200


@app.route("/signin", methods=["POST", "OPTIONS"])
def signin():

    # Handles CORS preflight request.
    if request.method == "OPTIONS":
        return jsonify({"status": "OK"}), 200

    # parse incoming request if empty return error
    data = request.get_json(silent=True)
    if data is None:
        return jsonify({"error": "Request must be JSON"}), 415

    #set username and password from JSON
    username = data.get("username")
    password = data.get("password")
    email = data.get("email")

    # Check if user already exists
    existing_user = User.query.filter_by(username=username).first()
    if existing_user is not None:
        return jsonify({"success": False, "message": "User already exists"}), 409

    # Create new user
    new_user = User(
        username=username,
        password=password,
        email=email,
        OTP=pyotp.random_base32()
    )

    db.session.add(new_user)
    db.session.commit()

    return jsonify({"success": True, "message": "User created", "username": username}), 201

@app.route("/totp-qr/<username>")
@cross_origin()
def totp_qr(username):
    user = User.query.filter_by(username=username).first()
    if not user:
        return "User not found", 404

    totp = pyotp.TOTP(user.OTP)
    uri = totp.provisioning_uri(name=user.email, issuer_name="MyFlaskApp")

    import qrcode
    import io
    img = qrcode.make(uri)
    buf = io.BytesIO()
    img.save(buf)
    buf.seek(0)

    return send_file(buf, mimetype="image/png")

# Start the Flask development server
if __name__ == "__main__":
    app.run(port=5000, debug=True)

