import React from 'react';

const About = () => {
  return (
    <div className="max-w-4xl mx-auto mt-10 p-8 bg-white rounded-2xl shadow-lg border border-slate-100">
      <h1 className="text-3xl font-bold text-slate-800 mb-6 border-b pb-4">About DeepGuard</h1>
      
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-semibold text-blue-600 mb-2">Project Overview</h2>
          <p className="text-slate-600 leading-relaxed">
            DeepGuard is a state-of-the-art forensic tool designed to combat the spread of misinformation. 
            Using advanced Convolutional Neural Networks (CNN), specifically the MesoNet architecture, 
            it detects subtle artifacts in video frames that are invisible to the human eye.
          </p>
        </div>

        <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h2 className="text-xl font-semibold text-slate-800 mb-4">Project Details</h2>
          <ul className="space-y-3 text-slate-700">
            <li className="flex justify-between">
                <span className="font-bold">Project Name:</span>
                <span>DeepGuard - AI-Based Deepfake Detection System</span>
            </li>
            <li className="flex justify-between">
              <span className="font-bold">Student Name:</span>
              <span>Rushikesh Patil</span>
            </li>
            <li className="flex justify-between">
              <span className="font-bold">Course:</span>
              <span>MCA (Sem IV)</span>
            </li>
            <li className="flex justify-between">
              <span className="font-bold">College:</span>
              <span>Trinity Academy of Engineering</span>
            </li>
            <li className="flex justify-between">
              <span className="font-bold">Subject:</span>
              <span>Major Project</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-semibold text-slate-800 mb-3">Under the Guidance of</h2>
        <div className="flex items-center space-x-4 bg-blue-50 p-4 rounded-lg border border-blue-100">
          <div className="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center text-blue-700 font-bold">
            G
          </div>
          <div>
            <p className="font-bold text-slate-900">Prof. Pramod Jadhao</p>
            <p className="text-sm text-slate-500">Department of MCA</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;