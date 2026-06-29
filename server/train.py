import os
from mesonet import Meso4
from tensorflow.keras.preprocessing.image import ImageDataGenerator

# 1. Configuration
DATASET_PATH = 'dataset'
img_width, img_height = 256, 256
batch_size = 16  # Processes 16 images at a time
epochs = 5       # Number of times it loops through the data

print("🚀 Starting DeepGuard AI Training Sequence...\n")

# 2. Data Preparation (Loads images from the dataset folder)
train_datagen = ImageDataGenerator(rescale=1./255, validation_split=0.2)

print("Loading Training Data:")
train_generator = train_datagen.flow_from_directory(
    DATASET_PATH,
    target_size=(img_width, img_height),
    batch_size=batch_size,
    class_mode='binary',
    subset='training'
)

print("Loading Validation Data:")
validation_generator = train_datagen.flow_from_directory(
    DATASET_PATH,
    target_size=(img_width, img_height),
    batch_size=batch_size,
    class_mode='binary',
    subset='validation'
)

# 3. Initialize Model
print("\n🧠 Building Meso-4 CNN Architecture...")
cnn = Meso4()

# 4. Train the Model
print("\n⚙️ Training initiated. This may take a few minutes...")
cnn.model.fit(
    train_generator,
    steps_per_epoch=max(1, train_generator.samples // batch_size),
    validation_data=validation_generator,
    validation_steps=max(1, validation_generator.samples // batch_size),
    epochs=epochs
)

# 5. Save the Trained Weights
os.makedirs('models', exist_ok=True)
cnn.model.save('models/deepfake_model.h5')
print("\n✅ Training Complete! The AI brain has been saved to: models/deepfake_model.h5")