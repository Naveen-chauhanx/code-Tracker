from flask import Flask, request, jsonify
from bs4 import BeautifulSoup
import requests
from flask_cors import CORS

import os

app = Flask(__name__)
CORS(app)

@app.route('/gfg-profile', methods=['GET'])
def gfg_profile():
    username = request.args.get('handle')
    if not username:
        return jsonify({"error": "Username required"}), 400

    url = f"https://www.geeksforgeeks.org/user/{username}/"
    try:
        response = requests.get(url)
        if response.status_code != 200:
            return jsonify({"error": "User not found"}), 404

        soup = BeautifulSoup(response.content, 'html.parser')

        # Extracting data
        b_tags = [tag.get_text(strip=True) for tag in soup.find_all('b')]
        score_tags = [tag.get_text(strip=True) for tag in soup.find_all(class_='scoreCard_head_left--score__oSi_x')]

        # Check if the score_tags list is empty or doesn't contain expected values
        if not score_tags or len(score_tags) < 2:
            return jsonify({"error": "Profile data incomplete or not found"}), 500

        data = {
            "name": username,
            "institute": "N/A",  # You can scrape more info here if available
            "current_streak": 0,  # Modify as necessary
            "badges": [],  # Modify as necessary
            "articles_published": 0,  # Modify as necessary
            "courses": [],  # Modify as necessary
            "total_problems_solved": int(score_tags[1]) if score_tags[1].isdigit() else 0,
            "easy_problems_solved": 0,  # Modify as necessary
            "medium_problems_solved": 0,  # Modify as necessary
            "hard_problems_solved": 0,  # Modify as necessary
            "coding_score": int(score_tags[0]) if score_tags[0].isdigit() else 0,
        }

        return jsonify({"profile": data})

    except Exception as e:
        return jsonify({"error": f"Failed to retrieve data: {str(e)}"}), 500



if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5001))
    app.run(host="0.0.0.0", port=port)

