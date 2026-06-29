import cv2
import os

def extract_frames_from_folder(video_folder, output_folder, max_frames_per_video=50):
    abs_video_folder = os.path.abspath(video_folder)
    abs_output_folder = os.path.abspath(output_folder)
    
    os.makedirs(abs_output_folder, exist_ok=True)
    
    if not os.path.exists(abs_video_folder):
        print(f"❌ Folder not found: {abs_video_folder}")
        return

    # NEW LOGIC: Look inside all folders and subfolders for actual files
    video_files_paths = []
    for root, dirs, files in os.walk(abs_video_folder):
        for file in files:
            if file.endswith(('.mp4', '.avi', '.mov')):
                video_files_paths.append(os.path.join(root, file))

    print(f"Found {len(video_files_paths)} videos in {abs_video_folder}")
    
    total_extracted = 0
    
    for video_path in video_files_paths:
        video_file = os.path.basename(video_path) # Get just the filename
        cap = cv2.VideoCapture(video_path)
        
        if not cap.isOpened():
            print(f"❌ Failed to open video: {video_file}. (File might be corrupted or unreadable)")
            continue

        frame_count = 0
        saved_count = 0
        
        while True:
            success, frame = cap.read()
            if not success or saved_count >= max_frames_per_video:
                break
            
            # Extract every 5th frame
            if frame_count % 5 == 0:
                resized_frame = cv2.resize(frame, (256, 256))
                filename = f"{video_file.split('.')[0]}_frame_{saved_count}.jpg"
                output_path = os.path.join(abs_output_folder, filename)
                cv2.imwrite(output_path, resized_frame)
                
                saved_count += 1
                total_extracted += 1
                
            frame_count += 1
            
        cap.release()
        print(f"✅ Extracted {saved_count} frames from {video_file}")

    print(f"🎉 Total frames extracted to {abs_output_folder}: {total_extracted}\n")

if __name__ == '__main__':
    print("--- Extracting REAL Videos ---")
    extract_frames_from_folder(os.path.join('raw_videos', 'real'), os.path.join('dataset', 'real'))
    
    print("--- Extracting FAKE Videos ---")
    extract_frames_from_folder(os.path.join('raw_videos', 'fake'), os.path.join('dataset', 'fake'))
    
    print("Data preparation complete! You can now run train.py")