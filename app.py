from flask import Flask, render_template
import mysql.connector

app = Flask(__name__)

db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="$$$$",
    database="portfolio_db"
)

@app.route("/")
def home():

    cursor = db.cursor(dictionary=True)

    cursor.execute(
        "SELECT * FROM portfolio_projects"
    )

    projects = cursor.fetchall()

    return render_template(
        "index.html",
        projects=projects
    )

if __name__ == "__main__":
    app.run(debug=True)