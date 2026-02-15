from flask import Flask, request, jsonify
from bs4 import BeautifulSoup
import requests
from flask_cors import CORS
import os
# Initialize Flask app
app = Flask(__name__)
CORS(app)

@app.route('/code360-profile', methods=['GET'])
def code360_profile():
    username = request.args.get('handle')
    if not username:
        return jsonify({"error": "Username required"}), 400

    url = f"https://www.naukri.com/code360/profile/{username}"
    try:
        response = requests.get(url)
        if response.status_code != 200:
            return jsonify({"error": "User not found"}), 404

        soup = BeautifulSoup(response.content, 'html.parser')

        # Debugging: Check if the right div is found for total problems solved
        total_solved_tag = soup.find('div', class_='total zen-typo-subtitle-large')

        total_problems_solved = 0
        if total_solved_tag:
            total_text = total_solved_tag.get_text(strip=True)
            total_problems_solved = int(total_text.split()[0]) if total_text.split()[0].isdigit() else 0

        type_tags = soup.find_all('div', class_='value')

        easy = medium = hard = 0
        if len(type_tags) >= 4:
            easy_text = type_tags[1].get_text(strip=True)
            medium_text = type_tags[2].get_text(strip=True)
            hard_text = type_tags[3].get_text(strip=True)

            easy = int(easy_text) if easy_text.isdigit() else 0
            medium = int(medium_text) if medium_text.isdigit() else 0
            hard = int(hard_text) if hard_text.isdigit() else 0

        data = {
            "name": username,
            "institute": "N/A",        # Placeholder
            "current_streak": 0,        # Placeholder
            "badges": [],               # Placeholder
            "articles_published": 0,    # Placeholder
            "courses": [],              # Placeholder
            "total_problems_solved": total_problems_solved,
            "easy_problems_solved": easy,
            "medium_problems_solved": medium,
            "hard_problems_solved": hard,
            "coding_score": 0           # Placeholder
        }

        return jsonify({"profile": data})

    except Exception as e:
        return jsonify({"error": f"Failed to retrieve data: {str(e)}"}), 500




if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5001))
    app.run(host="0.0.0.0", port=port)

