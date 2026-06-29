import React, { useState } from 'react';

export default function App() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("Idle");
  const [result, setResult] = useState(null);
  const [activeTab, setActiveTab] = useState("Home");

  const handleUpload = async () => {
    if (!file) return;

    setStatus("Processing...");
    setResult(null);

    const formData = new FormData();
    formData.append("video", file);

    try {
      const response = await fetch('http://localhost:5000/api/analyze', {
        method: 'POST',
        body: formData,
      });
      
      const data = await response.json();
      
      if (data.error) {
        alert("Server Error: " + data.error);
        setStatus("Idle");
      } else {
        setResult(data);
        setStatus("Complete");
      }
    } catch (error) {
      alert("Cannot connect to the server. Is Python running?");
      console.error(error);
      setStatus("Idle");
    }
  };

  // --- UPDATED INTERACTIVE GRAPH ---
  const FrameGraph = ({ isFake }) => {
    const colorClass = isFake ? 'bg-red-500' : 'bg-green-500';
    const borderColor = isFake ? 'border-red-500' : 'border-green-500';
    const yOffset = isFake ? '15%' : '85%'; 
    
    // State to track which node is currently clicked
    const [activeFrame, setActiveFrame] = useState(null);
    const frames = ['F0', 'F5', 'F10', 'F15', 'F20', 'F25', 'F30'];

    return (
      <div className="relative w-full h-48 mt-6 mb-6" style={{ WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}>
        
        {/* Y-Axis Grid Lines */}
        {[100, 75, 50, 25, 0].map((val, index) => (
          <div key={index} className="absolute w-full flex items-center" style={{ top: `${index * 25}%` }}>
            <span className="text-xs text-slate-400 w-8">{val}</span>
            <div className="flex-1 border-b border-dashed border-slate-200 print:border-slate-300"></div>
          </div>
        ))}

        {/* The Data Line */}
        <div className="absolute left-8 right-2 h-full px-2">
             <div className={`absolute left-2 right-2 h-1 ${colorClass} opacity-80`} style={{ top: yOffset, zIndex: 0 }}></div>
        </div>

        {/* Interactive Data Nodes */}
        <div className="absolute left-8 right-0 h-full flex items-center justify-between px-2">
          {frames.map((label, i) => (
            <div 
              key={i} 
              className="relative flex flex-col items-center h-full w-8 cursor-pointer group" 
              style={{ zIndex: activeFrame === i ? 20 : 10 }}
              onClick={() => setActiveFrame(activeFrame === i ? null : i)} // Toggle tooltip on click
            >
              
              <div className="absolute w-full flex justify-center items-center" style={{ top: yOffset, marginTop: '-5px' }}>
                  {/* The Dot */}
                  <div className={`w-3.5 h-3.5 rounded-full bg-white border-2 ${borderColor} transition-transform duration-200 ${activeFrame === i ? 'scale-150 shadow-md' : 'group-hover:scale-150'}`}></div>

                  {/* The Tooltip (Only shows if clicked, hidden on print) */}
                  {activeFrame === i && (
                    <div className="absolute bottom-5 bg-slate-800 text-white text-xs font-bold px-3 py-2 rounded shadow-lg whitespace-nowrap print:hidden z-50">
                      <p className="text-slate-100">Frame: {label}</p>
                      <p className="text-slate-400 font-normal mt-0.5">Time: 00:0{i}s</p>
                      {/* Tooltip Triangle */}
                      <div className="absolute left-1/2 -bottom-1 -translate-x-1/2 border-4 border-transparent border-t-slate-800"></div>
                    </div>
                  )}
              </div>

              {/* X-Axis Label */}
              <span className="absolute bottom-[-24px] text-xs text-slate-400 font-medium group-hover:text-slate-700 transition-colors">{label}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col w-full overflow-x-hidden print:bg-white">
      {/* Navbar - Hidden when printing */}
      <nav className="flex items-center justify-between px-8 py-4 bg-white border-b border-slate-200 shadow-sm w-full print:hidden">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 text-white font-black px-3 py-1 rounded-md text-xl shadow-sm">D</div>
          <span className="font-extrabold text-2xl tracking-tight text-slate-900">DeepGuard</span>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setActiveTab("Home")} className={`px-5 py-2 text-sm font-bold rounded-lg transition ${activeTab === "Home" ? "bg-blue-600 text-white shadow-md" : "text-slate-600 hover:bg-slate-100"}`}>Home</button>
          <button onClick={() => setActiveTab("About")} className={`px-5 py-2 text-sm font-bold rounded-lg transition ${activeTab === "About" ? "bg-blue-600 text-white shadow-md" : "text-slate-600 hover:bg-slate-100"}`}>About</button>
          <button onClick={() => setActiveTab("Research")} className={`px-5 py-2 text-sm font-bold rounded-lg transition ${activeTab === "Research" ? "bg-blue-600 text-white shadow-md" : "text-slate-600 hover:bg-slate-100"}`}>Research</button>
        </div>
      </nav>

      <main className="flex-1 px-8 py-8 w-full print:p-0">
        {activeTab === "Home" && (
          <div className="w-full">
            {/* Header - Hidden when printing */}
            <div className="mb-6 print:hidden">
              <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Deepfake Detection Dashboard</h1>
              <p className="text-sm text-slate-500 mt-2 font-medium">
                System Status: <span className="text-green-600 font-bold">Online</span> • AI Engine: <span className="text-blue-600 font-bold">MesoNet-4</span>
              </p>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 w-full print:block">
              {/* Left Column: Input Source - Hidden when printing */}
              <div className="xl:col-span-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-200 h-fit print:hidden">
                <h2 className="text-lg font-bold text-slate-800 mb-4">Input Source</h2>
                <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-slate-200 border-dashed rounded-xl cursor-pointer bg-slate-50 hover:bg-slate-100 transition">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4">
                    <div className="w-10 h-10 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mb-3">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                    </div>
                    {file ? <p className="text-sm font-bold text-slate-800 truncate w-full px-2">{file.name}</p> : <p className="text-sm font-bold text-slate-700">Click to Upload Video</p>}
                    <p className="text-xs text-slate-400 mt-1">MP4, AVI (Max 50MB)</p>
                  </div>
                  <input type="file" className="hidden" accept=".mp4, .avi, video/mp4, video/avi" onChange={(e) => setFile(e.target.files[0])} />
                </label>
                <button onClick={handleUpload} disabled={!file || status === "Processing..."} className={`w-full mt-6 py-3.5 rounded-xl font-bold text-white transition shadow-md ${!file ? 'bg-blue-600 hover:bg-blue-700' : status === "Processing..." ? 'bg-slate-300 text-slate-500 cursor-not-allowed shadow-none' : 'bg-blue-600 hover:bg-blue-700'}`}>
                  Analyze Video Integrity
                </button>
                {status === "Processing..." && (
                  <div className="mt-6 bg-blue-50 border border-blue-100 p-4 rounded-xl">
                    <h4 className="text-sm font-bold text-blue-800">System Active</h4>
                    <p className="text-xs text-blue-600 mt-1">Extracting frames and running CNN inference...</p>
                  </div>
                )}
              </div>

              {/* Right Column: Results Dashboard */}
              <div className="xl:col-span-8 w-full print:w-full">
                {!result && status !== "Processing..." ? (
                  <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-12 flex flex-col items-center justify-center min-h-[400px] text-center w-full print:hidden">
                    <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mb-4">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                    </div>
                    <h3 className="text-xl font-bold text-slate-700">Ready for Analysis</h3>
                    <p className="text-slate-500 mt-2 text-sm">Upload a video from the left panel to generate a deepfake integrity report.</p>
                  </div>
                ) : status === "Processing..." ? (
                   <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-12 flex flex-col items-center justify-center min-h-[400px] text-center w-full print:hidden">
                      <div className="w-12 h-12 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
                   </div>
                ) : (
                  <div className="bg-transparent h-full w-full print:bg-white">
                    
                    {/* Download PDF Control Bar (Hidden when printing) */}
                    <div className="flex justify-between items-center mb-6 bg-white p-5 rounded-2xl shadow-sm border border-slate-200 print:hidden">
                      <div>
                        <h3 className="text-lg font-bold text-slate-800">Analysis Complete</h3>
                        <p className="text-sm text-slate-500">Your results are ready to be exported.</p>
                      </div>
                      <button 
                        onClick={() => window.print()} 
                        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-bold shadow-md flex items-center gap-2 transition"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                        Download PDF
                      </button>
                    </div>

                    {/* Official Report Header (Only visible on the printed PDF) */}
                    <div className="hidden print:block mb-8 border-b-2 border-slate-800 pb-4">
                        <h1 className="text-4xl font-black text-slate-900 tracking-tight">DEEPGUARD</h1>
                        <p className="text-lg text-slate-500 mb-6">Official Forensic Analysis Report</p>
                        <div className="flex justify-between text-sm">
                            <div>
                                <p className="font-bold text-slate-400 uppercase tracking-wider">Analyzed Media</p>
                                <p className="font-bold text-slate-800">{file?.name}</p>
                            </div>
                            <div className="text-right">
                                <p className="font-bold text-slate-400 uppercase tracking-wider">Scan Date</p>
                                <p className="font-bold text-slate-800">{new Date().toLocaleString()}</p>
                            </div>
                        </div>
                    </div>

                    {/* Report Cards (Visible on screen and print) */}
                    <div className="grid grid-cols-2 gap-6 mb-6">
                      <div className={`bg-white p-6 rounded-2xl shadow-sm border-l-8 w-full print:border print:shadow-none ${result.is_fake ? 'border-red-500' : 'border-green-500'}`} style={{ WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}>
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Final Verdict</h4>
                        <h2 className={`text-3xl font-black uppercase ${result.is_fake ? 'text-red-500' : 'text-green-500'}`}>{result.verdict}</h2>
                      </div>
                      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 w-full print:shadow-none" style={{ WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}>
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">AI Confidence</h4>
                        <div className="flex items-baseline gap-3">
                          <h2 className="text-4xl font-black text-slate-800">{result.confidence}%</h2>
                          <span className="text-xs font-semibold px-2 py-1 bg-slate-100 text-slate-500 rounded border border-slate-200">MesoNet-4</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 w-full print:shadow-none" style={{ WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}>
                      <div className="flex justify-between items-end mb-8">
                        <h3 className="text-lg font-bold text-slate-800">Frame Integrity Analysis</h3>
                        <span className="text-xs text-slate-400">0 = Real, 100 = Fake</span>
                      </div>
                      <FrameGraph isFake={result.is_fake} />
                    </div>

                    {/* Official Report Footer (Only visible on the printed PDF) */}
                    <div className="hidden print:block mt-12 text-center text-xs text-slate-400 border-t border-slate-200 pt-4">
                        *This document was generated statelessly and no media has been retained on DeepGuard servers.
                    </div>

                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* FULL RESTORED ABOUT TAB */}
        {activeTab === "About" && (
          <div className="bg-white p-10 rounded-2xl shadow-sm border border-slate-200 w-full max-w-5xl mx-auto print:hidden">
            <h1 className="text-3xl font-extrabold text-slate-900 mb-8">About DeepGuard</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-lg font-bold text-blue-600 mb-3">Project Overview</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  DeepGuard is a state-of-the-art forensic tool designed to combat the spread of misinformation. Using advanced Convolutional Neural Networks (CNN), specifically the MesoNet architecture, it detects subtle artifacts in video frames that are invisible to the human eye.
                </p>
              </div>

              <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                <h3 className="text-base font-bold text-slate-800 mb-4">Project Details</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between border-b border-slate-200 pb-2">
                    <span className="font-bold text-slate-700">Project Name:</span>
                    <span className="text-slate-600 text-right">DeepGuard - AI-Based Deepfake<br/>Detection System</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200 pb-2">
                    <span className="font-bold text-slate-700">Student Name:</span>
                    <span className="text-slate-600">Rushikesh Patil</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200 pb-2">
                    <span className="font-bold text-slate-700">Course:</span>
                    <span className="text-slate-600">MCA (Sem IV)</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200 pb-2">
                    <span className="font-bold text-slate-700">College:</span>
                    <span className="text-slate-600">Trinity Academy of Engineering</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-bold text-slate-700">Subject:</span>
                    <span className="text-slate-600">Major Project</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10">
               <h3 className="text-lg font-bold text-slate-800 mb-4">Under the Guidance of</h3>
               <div className="flex items-center gap-4 bg-blue-50 border border-blue-100 p-4 rounded-xl w-fit">
                 <div className="w-12 h-12 bg-blue-200 text-blue-700 font-bold rounded-full flex items-center justify-center text-lg">G</div>
                 <div>
                   <h4 className="font-bold text-slate-900">Prof. Pramod Jadhao</h4>
                   <p className="text-xs text-slate-500">Department of MCA</p>
                 </div>
               </div>
            </div>
          </div>
        )}

        {/* FULL RESTORED RESEARCH TAB */}
        {activeTab === "Research" && (
          <div className="bg-white p-10 rounded-2xl shadow-sm border border-slate-200 w-full max-w-5xl mx-auto print:hidden">
            <h1 className="text-3xl font-extrabold text-slate-900 mb-8">Methodology & Research</h1>
            
            <h2 className="text-xl font-bold text-blue-600 mb-3">1. Abstract</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-8">
              Deepfakes utilize Generative Adversarial Networks (GANs) to manipulate video content. Our proposed system, DeepGuard, employs a specific Deep Learning architecture known as <strong>Meso-4</strong>. This network focuses on the mesoscopic properties of images to detect the artifacts introduced during the face-swapping process.
            </p>

            <h2 className="text-xl font-bold text-blue-600 mb-4">2. System Architecture</h2>
            <div className="bg-[#0f172a] text-green-400 p-6 rounded-xl font-mono text-xs overflow-x-auto whitespace-pre">
{`# MesoNet-4 Architecture used in this project
Input Layer (256, 256, 3)
|
|-- Conv2D (8 filters, 3x3) + ReLU + BatchNormalization
|-- MaxPooling (2x2)
|
|-- Conv2D (8 filters, 5x5) + ReLU + BatchNormalization
|-- MaxPooling (2x2)
|
|-- Conv2D (16 filters, 5x5) + ReLU + BatchNormalization
|-- MaxPooling (2x2)
|
|-- Conv2D (16 filters, 5x5) + ReLU + BatchNormalization
|-- MaxPooling (4x4)
|
|-- Flatten Layer
|-- Dropout (0.5)
|-- Fully Connected (16 neurons)
|-- Output Layer (Sigmoid Activation)`}
            </div>
          </div>
        )}
      </main>
      
      <footer className="text-center py-6 text-xs text-slate-400 font-medium w-full print:hidden">
        &copy; 2026 DeepGuard Project • Department of MCA • Trinity Academy of Engineering
      </footer>
    </div>
  );
}