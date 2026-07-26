from flask import Flask, request, jsonify
from flask_cors import CORS



app = Flask(__name__)
CORS(app)

# Define the /login route
@app.route("/login", methods=["GET", "POST"])
def login():
    #confirm the frontend sends a GET request
    if request.method == "GET":
        return "Login endpoint is alive"

    data = request.get_json()

    # check password and username are retrieved.
    print("Received login:", data["username"], data["password"])
    return jsonify({"message": "Login received", "data": data})

# Start the Flask development server
if __name__ == "__main__":
    app.run(port=5000, debug=True)

