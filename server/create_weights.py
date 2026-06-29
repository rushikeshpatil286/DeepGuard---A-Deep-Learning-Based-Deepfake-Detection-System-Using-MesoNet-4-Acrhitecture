from mesonet import Meso4
import os

# Initialize the model
cnn = Meso4()

# Create 'models' folder if it doesn't exist
if not os.path.exists('models'):
    os.makedirs('models')

# Save the model structure and weights
# This file is what your app will load!
cnn.model.save('models/deepfake_model.h5')

print("✅ Model file created at: server/models/deepfake_model.h5")