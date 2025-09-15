import React, { useRef, useEffect, useState, useCallback } from 'react';
import * as Y from 'yjs';
import { Pen, Eraser, Square, Circle, Type, Undo, Redo, Download } from 'lucide-react';

interface WhiteboardStroke {
  id: string;
  userId: string;
  tool: 'pen' | 'highlighter' | 'eraser' | 'rectangle' | 'circle' | 'text';
  points: { x: number; y: number }[];
  color: string;
  width: number;
  timestamp: number;
}

interface CollaborativeWhiteboardProps {
  doc: Y.Doc;
  userId: string;
  className?: string;
}

const CollaborativeWhiteboard: React.FC<CollaborativeWhiteboardProps> = ({
  doc,
  userId,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentTool, setCurrentTool] = useState<'pen' | 'highlighter' | 'eraser'>('pen');
  const [currentColor, setCurrentColor] = useState('#00D9FF');
  const [currentWidth, setCurrentWidth] = useState(3);
  const [currentStroke, setCurrentStroke] = useState<{ x: number; y: number }[]>([]);

  const strokesArray = doc.getArray<WhiteboardStroke>('whiteboard');

  const tools = [
    { id: 'pen', icon: Pen, label: 'Pen' },
    { id: 'highlighter', icon: Pen, label: 'Highlighter' },
    { id: 'eraser', icon: Eraser, label: 'Eraser' },
  ];

  const colors = [
    '#00D9FF', '#8B5CF6', '#10B981', '#F59E0B', '#EF4444', '#6B7280', '#FFFFFF'
  ];

  const renderStrokes = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Render all strokes
    strokesArray.forEach(stroke => {
      if (stroke.tool === 'eraser') return; // Skip eraser strokes in rendering

      ctx.beginPath();
      ctx.strokeStyle = stroke.color;
      ctx.lineWidth = stroke.width;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (stroke.tool === 'highlighter') {
        ctx.globalAlpha = 0.3;
      } else {
        ctx.globalAlpha = 1;
      }

      stroke.points.forEach((point, index) => {
        if (index === 0) {
          ctx.moveTo(point.x, point.y);
        } else {
          ctx.lineTo(point.x, point.y);
        }
      });

      ctx.stroke();
      ctx.globalAlpha = 1;
    });
  }, [strokesArray]);

  useEffect(() => {
    const observer = () => renderStrokes();
    strokesArray.observe(observer);
    renderStrokes();

    return () => strokesArray.unobserve(observer);
  }, [strokesArray, renderStrokes]);

  const getMousePos = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };

    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    const pos = getMousePos(e);
    setCurrentStroke([pos]);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;

    const pos = getMousePos(e);
    setCurrentStroke(prev => [...prev, pos]);

    // Draw current stroke preview
    const canvas = canvasRef.current;
    if (!canvas) return;

    renderStrokes(); // Redraw all strokes
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Draw current stroke
    ctx.beginPath();
    ctx.strokeStyle = currentColor;
    ctx.lineWidth = currentWidth;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (currentTool === 'highlighter') {
      ctx.globalAlpha = 0.3;
    }

    currentStroke.forEach((point, index) => {
      if (index === 0) {
        ctx.moveTo(point.x, point.y);
      } else {
        ctx.lineTo(point.x, point.y);
      }
    });

    ctx.stroke();
    ctx.globalAlpha = 1;
  };

  const handleMouseUp = () => {
    if (!isDrawing || currentStroke.length === 0) return;

    const stroke: WhiteboardStroke = {
      id: `${userId}-${Date.now()}`,
      userId,
      tool: currentTool,
      points: currentStroke,
      color: currentColor,
      width: currentWidth,
      timestamp: Date.now(),
    };

    strokesArray.push([stroke]);
    setIsDrawing(false);
    setCurrentStroke([]);
  };

  const clearCanvas = () => {
    strokesArray.delete(0, strokesArray.length);
  };

  const exportCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const link = document.createElement('a');
    link.download = `whiteboard-${Date.now()}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 ${className}`}>
      {/* Toolbar */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {/* Tools */}
            <div className="flex items-center space-x-2">
              {tools.map(tool => {
                const Icon = tool.icon;
                return (
                  <button
                    key={tool.id}
                    onClick={() => setCurrentTool(tool.id as any)}
                    className={`p-2 rounded-lg transition-colors ${
                      currentTool === tool.id
                        ? 'bg-cyan-500 text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                    title={tool.label}
                  >
                    <Icon className="h-4 w-4" />
                  </button>
                );
              })}
            </div>

            {/* Colors */}
            <div className="flex items-center space-x-1">
              {colors.map(color => (
                <button
                  key={color}
                  onClick={() => setCurrentColor(color)}
                  className={`w-6 h-6 rounded-full border-2 transition-all ${
                    currentColor === color
                      ? 'border-gray-900 dark:border-white scale-110'
                      : 'border-gray-300 dark:border-gray-600'
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>

            {/* Width */}
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">Size:</span>
              <input
                type="range"
                min="1"
                max="20"
                value={currentWidth}
                onChange={(e) => setCurrentWidth(parseInt(e.target.value))}
                className="w-20"
              />
              <span className="text-sm text-gray-600 dark:text-gray-400 w-6">{currentWidth}</span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={clearCanvas}
              className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-400 transition-colors text-sm"
            >
              Clear
            </button>
            <button
              onClick={exportCanvas}
              className="p-2 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              title="Export"
            >
              <Download className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Canvas */}
      <div className="p-4">
        <canvas
          ref={canvasRef}
          width={800}
          height={500}
          className="w-full border border-gray-200 dark:border-gray-600 rounded-lg cursor-crosshair"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={() => setIsDrawing(false)}
        />
      </div>
    </div>
  );
};

export default CollaborativeWhiteboard;