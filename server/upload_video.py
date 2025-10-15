import requests
import sys
import os
from tqdm import tqdm
import time

def check_server():
    """Check if the Flask server is running and accessible."""
    try:
        response = requests.get('http://localhost:5000/')
        return True
    except requests.exceptions.ConnectionError:
        return False

def upload_video(file_path):
    """
    Upload a video file to the Flask server for emotion analysis.
    """
    # Check if server is running
    if not check_server():
        print("\nError: Could not connect to the server.")
        print("Please make sure:")
        print("1. The Flask server (video_analysis.py) is running")
        print("2. The server is accessible at http://localhost:5000")
        print("\nTo start the server, run: python server/video_analysis.py")
        return

    if not os.path.exists(file_path):
        print(f"\nError: File '{file_path}' does not exist.")
        return

    if not os.path.isfile(file_path):
        print(f"\nError: '{file_path}' is not a file.")
        return

    # Check if it's a video file
    video_extensions = {'.mp4', '.avi', '.mov', '.mkv'}
    if not any(file_path.lower().endswith(ext) for ext in video_extensions):
        print(f"\nError: File must be a video file (supported formats: {', '.join(video_extensions)})")
        return

    try:
        # Get file size for progress bar
        file_size = os.path.getsize(file_path)
        
        print(f"\nUploading: {os.path.basename(file_path)}")
        print(f"File size: {file_size / (1024*1024):.2f} MB")
        
        # Create a progress bar
        with open(file_path, 'rb') as f:
            files = {'video': (os.path.basename(file_path), f, 'video/mp4')}
            with tqdm(total=file_size, unit='B', unit_scale=True, desc="Progress") as pbar:
                response = requests.post(
                    'http://localhost:5000/analyze-video',
                    files=files,
                    stream=True
                )
                
                if response.status_code == 404:
                    print("\nError: The server endpoint '/analyze-video' was not found.")
                    print("Please make sure the Flask server is running the correct version of the code.")
                    return

        if response.status_code == 200:
            result = response.json()
            print("\nVideo Analysis Results:")
            print("-" * 50)
            print(f"Duration: {result['duration']:.2f} seconds")
            print(f"Faces Detected: {result['facesDetected']}")
            print(f"Frames Processed: {result['framesProcessed']}")
            print("\nEmotion Percentages:")
            for emotion, percentage in result['emotions'].items():
                print(f"{emotion.capitalize()}: {percentage:.2f}%")
            print(f"\nDominant Emotion: {result['dominantEmotion'].capitalize()}")
            print("\nAttention Metrics:")
            print(f"Attention Score: {result['attentionMetrics']['attentionScore']:.2f}")
            print(f"Face Detection Rate: {result['attentionMetrics']['faceDetectionRate']:.2f}")
        else:
            error_msg = response.json().get('error', 'Unknown error occurred') if response.headers.get('content-type') == 'application/json' else response.text
            print(f"\nError: {error_msg}")
            if response.status_code == 413:
                print("The video file might be too large. Maximum size is 50MB.")

    except requests.exceptions.ConnectionError:
        print("\nError: Could not connect to the server. Make sure the Flask server is running.")
        print("To start the server, run: python server/video_analysis.py")
    except Exception as e:
        print(f"\nError: {str(e)}")

def main():
    print("Video Emotion Analysis Upload Tool")
    print("=================================")
    print("\nSupported video formats: .mp4, .avi, .mov, .mkv")
    print("Maximum file size: 50MB")
    
    while True:
        print("\nOptions:")
        print("1. Upload a video file")
        print("2. Exit")
        
        choice = input("\nEnter your choice (1-2): ").strip()
        
        if choice == "1":
            print("\nTip: You can drag and drop your video file into the terminal window")
            file_path = input("Enter the path to your video file: ").strip().strip('"')  # Remove quotes if present
            upload_video(file_path)
        elif choice == "2":
            print("\nGoodbye!")
            break
        else:
            print("\nInvalid choice. Please try again.")

if __name__ == "__main__":
    main() 