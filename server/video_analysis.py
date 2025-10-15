from flask import Flask, request, jsonify
from flask_cors import CORS
import cv2
import numpy as np
import tempfile
import os
import logging
import traceback

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__)
CORS(app)

ALLOWED_EXTENSIONS = {'mp4', 'avi', 'mov', 'mkv'}
MAX_VIDEO_SIZE = 50 * 1024 * 1024  # 50MB limit

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def validate_video(video_path):
    """Validate video file before processing."""
    try:
        cap = cv2.VideoCapture(video_path)
        if not cap.isOpened():
            return False, "Could not open video file"
        
        # Check video properties
        fps = cap.get(cv2.CAP_PROP_FPS)
        frame_count = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
        width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
        height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
        
        if fps <= 0 or frame_count <= 0:
            return False, "Invalid video format or corrupted file"
        
        if width <= 0 or height <= 0:
            return False, "Invalid video dimensions"
        
        # Try reading first frame
        ret, frame = cap.read()
        if not ret or frame is None:
            return False, "Could not read video frames"
            
        cap.release()
        return True, "Video validation successful"
    except Exception as e:
        logger.error(f"Video validation error: {str(e)}")
        return False, f"Video validation failed: {str(e)}"

def analyze_video_emotions(video_path):
    logger.info(f"Starting video analysis for: {video_path}")
    
    # Validate video first
    is_valid, message = validate_video(video_path)
    if not is_valid:
        raise ValueError(message)
    
    cap = cv2.VideoCapture(video_path)
    
    # Get video properties
    fps = cap.get(cv2.CAP_PROP_FPS)
    frame_count = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    duration = frame_count / fps if fps > 0 else 0
    
    logger.info(f"Video properties - FPS: {fps}, Frame count: {frame_count}, Duration: {duration}s")
    
    # Load face detection model
    try:
        cascade_path = cv2.data.haarcascades + 'haarcascade_frontalface_default.xml'
        if not os.path.exists(cascade_path):
            raise FileNotFoundError(f"Cascade classifier file not found at {cascade_path}")
            
        face_cascade = cv2.CascadeClassifier(cascade_path)
        if face_cascade.empty():
            raise ValueError("Failed to load face cascade classifier")
    except Exception as e:
        logger.error(f"Error loading face detection model: {str(e)}")
        raise
    
    # Initialize counters
    total_faces = 0
    processed_frames = 0
    face_sizes = []
    
    # Process every 5th frame for better detection
    frame_interval = 5
    
    logger.info("Starting frame processing...")
    
    try:
        while cap.isOpened():
            ret, frame = cap.read()
            if not ret:
                break
                
            processed_frames += 1
            
            # Skip frames based on interval
            if processed_frames % frame_interval != 0:
                continue
                
            try:
                # Resize frame for faster processing
                height, width = frame.shape[:2]
                max_dimension = 800
                if max(height, width) > max_dimension:
                    scale = max_dimension / max(height, width)
                    frame = cv2.resize(frame, None, fx=scale, fy=scale)
                
                # Convert to grayscale for face detection
                gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
                
                # Detect faces with different scale factors
                faces = face_cascade.detectMultiScale(
                    gray,
                    scaleFactor=1.1,
                    minNeighbors=5,
                    minSize=(30, 30)
                )
                
                # Process each face
                for (x, y, w, h) in faces:
                    total_faces += 1
                    face_sizes.append(w * h)
                    
            except Exception as e:
                logger.error(f"Error processing frame {processed_frames}: {str(e)}")
                continue
            
            # Log progress every 100 frames
            if processed_frames % 100 == 0:
                logger.info(f"Processed {processed_frames} frames, detected {total_faces} faces so far")
    
    except Exception as e:
        logger.error(f"Error during video processing: {str(e)}")
        raise
    finally:
        cap.release()
    
    logger.info(f"Video processing completed. Total faces detected: {total_faces}")
    
    if processed_frames == 0:
        raise ValueError("No frames could be processed from the video")
    
    if total_faces == 0:
        logger.warning("No faces detected in the video")
    
    # Calculate attention metrics
    avg_face_size = np.mean(face_sizes) if face_sizes else 0
    face_size_std = np.std(face_sizes) if face_sizes else 0
    attention_score = min(100, (total_faces / (processed_frames / frame_interval)) * 100)
    
    # Calculate emotion percentages
    emotion_percentages = {
        'attentive': attention_score,
        'distracted': max(0, 100 - attention_score),
        'neutral': 50 + (face_size_std / (avg_face_size if avg_face_size > 0 else 1)) * 10
    }
    
    # Normalize percentages
    total = sum(emotion_percentages.values())
    if total > 0:
        emotion_percentages = {k: (v/total * 100) for k, v in emotion_percentages.items()}
    else:
        emotion_percentages = {'neutral': 100, 'attentive': 0, 'distracted': 0}
    
    # Determine dominant state
    dominant_state = max(emotion_percentages.items(), key=lambda x: x[1])[0]
    
    results = {
        'emotions': emotion_percentages,
        'dominantEmotion': dominant_state,
        'duration': round(duration, 2),
        'facesDetected': total_faces,
        'framesProcessed': processed_frames,
        'attentionMetrics': {
            'averageFaceSize': float(avg_face_size),
            'faceDetectionRate': float(total_faces / (processed_frames / frame_interval)),
            'attentionScore': float(attention_score)
        }
    }
    
    logger.info("Analysis results generated successfully")
    return results

@app.route('/')
def index():
    """Root endpoint to check if server is running."""
    return jsonify({'status': 'Server is running'})

@app.route('/analyze-video', methods=['POST'])
def analyze_video():
    logger.info("Received video analysis request")
    
    try:
        if 'video' not in request.files:
            return jsonify({'error': 'No video file provided'}), 400
            
        video_file = request.files['video']
        
        if video_file.filename == '':
            return jsonify({'error': 'No selected file'}), 400
            
        if not allowed_file(video_file.filename):
            return jsonify({'error': f'Invalid file type. Allowed types are: {", ".join(ALLOWED_EXTENSIONS)}'}), 400
            
        # Check file size
        video_file.seek(0, os.SEEK_END)
        file_size = video_file.tell()
        video_file.seek(0)
        
        if file_size > MAX_VIDEO_SIZE:
            return jsonify({'error': f'Video file too large. Maximum size is {MAX_VIDEO_SIZE/1024/1024}MB'}), 400
        
        logger.info(f"Processing video file: {video_file.filename} ({file_size/1024/1024:.2f}MB)")
        
        # Create a temporary file to store the uploaded video
        with tempfile.NamedTemporaryFile(delete=False, suffix=os.path.splitext(video_file.filename)[1]) as tmp:
            logger.info(f"Created temporary file: {tmp.name}")
            video_file.save(tmp.name)
            
            try:
                logger.info("Starting video analysis...")
                results = analyze_video_emotions(tmp.name)
                logger.info("Analysis completed successfully")
                return jsonify(results)
            except ValueError as ve:
                logger.error(f"Validation error: {str(ve)}")
                return jsonify({'error': str(ve)}), 400
            except Exception as e:
                logger.error(f"Analysis error: {str(e)}\n{traceback.format_exc()}")
                return jsonify({'error': 'Failed to analyze video. Please ensure the video contains visible faces and is not corrupted.'}), 500
            finally:
                try:
                    os.unlink(tmp.name)
                    logger.info("Temporary file cleaned up")
                except Exception as e:
                    logger.error(f"Error cleaning up temporary file: {str(e)}")
    
    except Exception as e:
        logger.error(f"Unexpected error: {str(e)}\n{traceback.format_exc()}")
        return jsonify({'error': 'An unexpected error occurred'}), 500

if __name__ == '__main__':
    logger.info("Starting Flask server...")
    app.run(debug=True, port=5000) 