import React, { useRef, useEffect, useState } from 'react';
import { Palette, Eraser, Download, Trash2, Undo, Circle } from 'lucide-react';

const DoodlePad: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentColor, setCurrentColor] = useState('#6366f1');
  const [currentTool, setCurrentTool] = useState<'pen' | 'eraser'>('pen');
  const [brushSize, setBrushSize] = useState(5);
  const [undoStack, setUndoStack] = useState<ImageData[]>([]);

  const colors = [
    '#6366f1', '#8b5cf6', '#ec4899', '#f59e0b',
    '#10b981', '#06b6d4', '#ef4444', '#000000',
    '#6b7280', '#f3f4f6', '#fbbf24', '#34d399'
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    // Set white background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Set default drawing properties
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    
    // Save initial state
    saveToUndoStack(ctx);
  }, []);

  const saveToUndoStack = (ctx: CanvasRenderingContext2D) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    setUndoStack(prev => [...prev.slice(-9), imageData]); // Keep last 10 states
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    setIsDrawing(true);
    
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);

    // Configure drawing style
    if (currentTool === 'pen') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = currentColor;
    } else {
      ctx.globalCompositeOperation = 'destination-out';
    }
    
    ctx.lineWidth = brushSize;
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    if (isDrawing) {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.closePath();
      saveToUndoStack(ctx);
    }
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    saveToUndoStack(ctx);
  };

  const undo = () => {
    if (undoStack.length <= 1) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const newStack = [...undoStack];
    newStack.pop(); // Remove current state
    const previousState = newStack[newStack.length - 1];
    
    if (previousState) {
      ctx.putImageData(previousState, 0, 0);
      setUndoStack(newStack);
    }
  };

  const downloadDrawing = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const link = document.createElement('a');
    link.download = `doodle-${new Date().toISOString().split('T')[0]}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  return (
    <div className="max-w-6xl mx-auto doodle-log-bg">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-white mb-4">Doodle Pad</h2>
        <p className="text-lg text-white">
          Express your creativity with colors and sketches 🎨
        </p>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Tools Panel */}
        <div className="lg:col-span-1">
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50 space-y-6">
            {/* Tool Selection */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
                <Palette className="w-5 h-5 mr-2 text-purple-500" />
                Tools
              </h3>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setCurrentTool('pen')}
                  className={`flex items-center justify-center p-3 rounded-lg transition-all duration-200 ${
                    currentTool === 'pen'
                      ? 'bg-purple-500 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <Circle className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setCurrentTool('eraser')}
                  className={`flex items-center justify-center p-3 rounded-lg transition-all duration-200 ${
                    currentTool === 'eraser'
                      ? 'bg-pink-500 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <Eraser className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Color Palette */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-4">Colors</h3>
              <div className="grid grid-cols-4 gap-2">
                {colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setCurrentColor(color)}
                    className={`w-10 h-10 rounded-lg transition-all duration-200 hover:scale-110 ${
                      currentColor === color ? 'ring-2 ring-offset-2 ring-purple-400' : ''
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            {/* Brush Size */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-4">Brush Size</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Size: {brushSize}px</span>
                  <div 
                    className="rounded-full bg-gray-800"
                    style={{ 
                      width: `${brushSize + 4}px`, 
                      height: `${brushSize + 4}px`,
                      backgroundColor: currentColor
                    }}
                  />
                </div>
                <input
                  type="range"
                  min="1"
                  max="20"
                  value={brushSize}
                  onChange={(e) => setBrushSize(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <button
                onClick={undo}
                disabled={undoStack.length <= 1}
                className="w-full flex items-center justify-center space-x-2 bg-yellow-100 text-yellow-700 py-2 rounded-lg hover:bg-yellow-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Undo className="w-4 h-4" />
                <span>Undo</span>
              </button>
              
              <button
                onClick={clearCanvas}
                className="w-full flex items-center justify-center space-x-2 bg-red-100 text-red-700 py-2 rounded-lg hover:bg-red-200 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                <span>Clear</span>
              </button>
              
              <button
                onClick={downloadDrawing}
                className="w-full flex items-center justify-center space-x-2 bg-green-100 text-green-700 py-2 rounded-lg hover:bg-green-200 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download</span>
              </button>
            </div>
          </div>
        </div>

        {/* Canvas Area */}
        <div className="lg:col-span-3">
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
            <div className="relative">
              {/* Canvas Container */}
              <div className="bg-white rounded-xl shadow-inner border-2 border-gray-200 overflow-hidden">
                <canvas
                  ref={canvasRef}
                  width={800}
                  height={600}
                  className="w-full h-96 lg:h-[500px] cursor-crosshair"
                  onMouseDown={startDrawing}
                  onMouseMove={draw}
                  onMouseUp={stopDrawing}
                  onMouseLeave={stopDrawing}
                  style={{ 
                    cursor: currentTool === 'eraser' ? 'grab' : 'crosshair',
                    touchAction: 'none'
                  }}
                />
              </div>

              {/* Current Tool Indicator */}
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 shadow-lg">
                <div className="flex items-center space-x-2">
                  {currentTool === 'pen' ? (
                    <>
                      <Circle className="w-4 h-4 text-purple-600" />
                      <span className="text-sm font-medium text-gray-700">Pen</span>
                    </>
                  ) : (
                    <>
                      <Eraser className="w-4 h-4 text-pink-600" />
                      <span className="text-sm font-medium text-gray-700">Eraser</span>
                    </>
                  )}
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ 
                      backgroundColor: currentTool === 'pen' ? currentColor : '#ef4444',
                      width: `${Math.max(brushSize / 2, 8)}px`,
                      height: `${Math.max(brushSize / 2, 8)}px`
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Instructions */}
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-600">
                🎨 Click and drag to draw • Use the eraser to remove • Download your masterpiece when done!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Inspiration */}
      <div className="mt-8 bg-gradient-to-r from-purple-100 via-pink-100 to-orange-100 rounded-2xl p-6 border border-purple-200">
        <div className="text-center">
          <h3 className="text-xl font-bold text-gray-800 mb-2">✨ Drawing Inspiration</h3>
          <p className="text-gray-700">
            "Every child is an artist. The problem is how to remain an artist once we grow up." - Pablo Picasso
          </p>
          <p className="text-sm text-gray-600 mt-2">
            Don't worry about perfection - just let your creativity flow! 🌈
          </p>
        </div>
      </div>
    </div>
  );
};

export default DoodlePad;