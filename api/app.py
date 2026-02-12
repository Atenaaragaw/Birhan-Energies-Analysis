from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app) # Vital for React to talk to Flask
analysis_results = [ {"id": 1, "event": "2008 Crisis", "mu_before": 132.50, "mu_after": 45.20, "impact": "-65.8%"}, {"id": 2, "event": "2014 OPEC", "mu_before": 103.10, "mu_after": 52.40, "impact": "-49.1%"}, {"id": 3, "event": "2022 Conflict", "mu_before": 92.10, "mu_after": 118.40, "impact": "+28.5%"} ]
@app.route('/api/change-points', methods=['GET'])
def get_change_points():
    # In a real app, you'd save your 'trace' results to a JSON or DB
    return jsonify(analysis_results)

if __name__ == '__main__':
    app.run(debug=True, port=5000)