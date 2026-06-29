import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from werkzeug.utils import secure_filename
from utils import analyze_video_frames

app = Flask(__name__)
# Enable CORS so the React frontend can talk to Flask
CORS(app)

# Configuration
UPLOAD_FOLDER = 'uploads'
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = 500 * 1024 * 1024  

# --- STRICT SECURITY RULE ADDED ---
ALLOWED_EXTENSIONS = {'mp4', 'avi'}

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@app.route('/api/analyze', methods=['POST'])
def analyze_video():
    if 'video' not in request.files:
        return jsonify({'error': 'No video file provided in the request'}), 400
        
    file = request.files['video']
    
    if file.filename == '':
        return jsonify({'error': 'No video selected for upload'}), 400
        
    # --- ENFORCE FILE TYPE CHECK ---
    if file and allowed_file(file.filename):
        filename = secure_filename(file.filename)
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(filepath)
        
        try:
            # Pass the video to the AI model
            final_confidence, _ = analyze_video_frames(filepath)
            
            # MATH FIX: Ensure it is treated as a percentage (0-100)
            if final_confidence <= 1.0:
                final_confidence = final_confidence * 100.0

            # Logic: If > 50%, it is FAKE
            if final_confidence > 50.0:
                is_fake = True
                verdict = "MANIPULATED VIDEO"
                display_conf = final_confidence
            else:
                is_fake = False
                verdict = "AUTHENTIC VIDEO"
                display_conf = 100.0 - final_confidence 
            
            # Cleanup the temporary video file to save server space
            if os.path.exists(filepath):
                os.remove(filepath)
                
            return jsonify({
                'filename': filename,
                'verdict': verdict,
                'is_fake': is_fake,
                'confidence': round(display_conf, 2)
            }), 200
            
        except Exception as e:
            if os.path.exists(filepath):
                os.remove(filepath)
            return jsonify({'error': f'Video analysis failed: {str(e)}'}), 500
    else:
        # --- REJECT INVALID FILES ---
        return jsonify({'error': 'Invalid file format. Only MP4 and AVI files are permitted.'}), 400

if __name__ == '__main__':
    print("🚀 DeepGuard Backend Server running on port 5000")
    app.run(debug=True, port=5000)