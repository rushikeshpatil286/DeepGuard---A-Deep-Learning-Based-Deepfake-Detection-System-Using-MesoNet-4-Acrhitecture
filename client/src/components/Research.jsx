import React from 'react';

const Research = () => {
  return (
    <div className="max-w-4xl mx-auto mt-10 p-8 bg-white rounded-2xl shadow-lg border border-slate-100">
      <h1 className="text-3xl font-bold text-slate-800 mb-6 border-b pb-4">Methodology & Research</h1>
      
      {/* Abstract Section */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-blue-600 mb-3">1. Abstract</h2>
        <p className="text-slate-600 text-justify leading-relaxed">
          Deepfakes utilize Generative Adversarial Networks (GANs) to manipulate video content. 
          Our proposed system, DeepGuard, employs a specific Deep Learning architecture known as 
          <strong> Meso-4 </strong>. This network focuses on the mesoscopic properties of images 
          to detect the artifacts introduced during the face-swapping process.
        </p>
      </div>

      {/* Architecture Section */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-blue-600 mb-3">2. System Architecture</h2>
        <div className="bg-slate-900 text-slate-300 p-6 rounded-xl font-mono text-sm overflow-x-auto">
          <p className="mb-2 text-green-400"># MesoNet-4 Architecture used in this project</p>
          <p>Input Layer (256, 256, 3)</p>
          <p>│</p>
          <p>├── Conv2D (8 filters, 3x3) + ReLU + BatchNormalization</p>
          <p>├── MaxPooling (2x2)</p>
          <p>│</p>
          <p>├── Conv2D (8 filters, 5x5) + ReLU + BatchNormalization</p>
          <p>├── MaxPooling (2x2)</p>
          <p>│</p>
          <p>├── Conv2D (16 filters, 5x5) + ReLU + BatchNormalization</p>
          <p>├── MaxPooling (2x2)</p>
          <p>│</p>
          <p>├── Conv2D (16 filters, 5x5) + ReLU + BatchNormalization</p>
          <p>├── MaxPooling (4x4)</p>
          <p>│</p>
          <p>├── Flatten Layer</p>
          <p>├── Dropout (0.5)</p>
          <p>├── Fully Connected (16 neurons)</p>
          <p>└── Output Layer (Sigmoid Activation)</p>
        </div>
      </div>

      {/* Performance Section */}
      <div>
        <h2 className="text-xl font-bold text-blue-600 mb-3">3. Performance Metrics</h2>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="text-2xl font-bold text-green-700">89.4%</div>
            <div className="text-sm text-green-600">Training Accuracy</div>
          </div>
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="text-2xl font-bold text-blue-700">0.34s</div>
            <div className="text-sm text-blue-600">Inference Time</div>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
            <div className="text-2xl font-bold text-purple-700">Meso-4</div>
            <div className="text-sm text-purple-600">Model Variant</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Research;