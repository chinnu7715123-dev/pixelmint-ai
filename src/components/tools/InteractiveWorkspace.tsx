import React, { useState, useRef, useEffect } from 'react';
import { 
  X, Upload, RefreshCw, Download, Sparkles, Sliders, Type, 
  RotateCw, FlipHorizontal, Scissors, ShieldAlert, Palette, 
  Check, Copy, Paintbrush, Play, QrCode, Trash2, Layers, Cpu, SearchCode 
} from 'lucide-react';
import { ImageTool, HistoryItem } from '../../types';

interface InteractiveWorkspaceProps {
  tool: ImageTool;
  onClose: () => void;
  onAddHistory: (item: HistoryItem) => void;
}

export default function InteractiveWorkspace({ tool, onClose, onAddHistory }: InteractiveWorkspaceProps) {
  // Common states
  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState('');
  const [photoLoaded, setPhotoLoaded] = useState(false);
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  // AI Generator specific states
  const [prompt, setPrompt] = useState('A futuristic cyber-neon visual of a panda astronaut, 8k resolution, vaporwave digital art style');
  const [aiStyle, setAiStyle] = useState('cyberpunk');
  const [aiRatio, setAiRatio] = useState<'1:1' | '16:9' | '9:16'>('1:1');
  const [generatedImgUrl, setGeneratedImgUrl] = useState<string | null>(null);

  // QR Code generator states
  const [qrText, setQrText] = useState('https://pixelmint-ai.studio/build');
  const [qrColor, setQrColor] = useState('#a855f7');
  const [qrBg, setQrBg] = useState('#080514');
  const [qrGeneratedUrl, setQrGeneratedUrl] = useState('');

  // Palette generator states
  const [extractedPalette, setExtractedPalette] = useState<string[]>([
    '#a855f7', '#ec4899', '#06b6d4', '#10b981', '#f59e0b'
  ]);
  const [copiedColor, setCopiedColor] = useState<string | null>(null);

  // Smart Canvas states for Edit Tools
  const displayCanvasRef = useRef<HTMLCanvasElement>(null);
  
  // Sliders
  const [brightness, setBrightness] = useState(100); // 0-200
  const [contrast, setContrast] = useState(100); // 0-200
  const [blur, setBlur] = useState(0); // 0-20 px
  const [grayscale, setGrayscale] = useState(0); // 0-100%
  const [sepia, setSepia] = useState(0); // 0-100%
  const [sharpen, setSharpen] = useState(0); // 0-5 index
  const [rotation, setRotation] = useState(0); // 0, 90, 180, 270
  const [hFlip, setHFlip] = useState(false);
  const [vFlip, setVFlip] = useState(false);

  // Meme & Typography
  const [topMemeText, setTopMemeText] = useState('');
  const [bottomMemeText, setBottomMemeText] = useState('');
  const [watermarkText, setWatermarkText] = useState('');
  const [outputFormat, setOutputFormat] = useState<'image/png' | 'image/jpeg' | 'image/webp'>('image/png');

  // Signature maker signature canvas variables
  const signatureCanvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawing = useRef(false);
  const [sigColor, setSigColor] = useState('#06b6d4');
  const [sigWidth, setSigWidth] = useState(3);

  // Reset active tool workspace parameters
  useEffect(() => {
    setGeneratedImgUrl(null);
    setPhotoLoaded(false);
    setOriginalImage(null);
    setErrorMessage('');
    setQrGeneratedUrl('');
    
    // Auto generate QR on start if selected
    if (tool.id === 'qr-generator') {
      triggerQrGeneration();
    }
  }, [tool]);

  // Loading indicator randomizers
  const simulateLoader = (targetText: string, finalAction: () => void) => {
    setLoading(true);
    setErrorMessage('');
    const texts = [
      'Sending packets to PixelMint servers...',
      'Synthesizing latent neural arrays...',
      'Decompressing image tensors...',
      'Re-assembling multi-spectral pixels...',
      'Perfecting canvas color gamut...'
    ];
    let index = 0;
    setLoadingText(targetText);

    const interval = setInterval(() => {
      if (index < texts.length) {
        setLoadingText(texts[index]);
        index++;
      } else {
        clearInterval(interval);
        setLoading(false);
        finalAction();
      }
    }, 1100);
  };

  // --- 1. AI Image generator submission ---
  const handleGenerateAiImage = () => {
    if (!prompt.trim()) {
      setErrorMessage('Please type a descriptive prompt to generate image output.');
      return;
    }

    simulateLoader('Initializing Pollinations AI image generator...', () => {
      // Build aesthetic prompt additions based on selected style
      let styledPrompt = prompt;
      if (aiStyle === 'anime') styledPrompt += ', beautifully detailed anime key visual, studio ghibli style, vibrant colors';
      if (aiStyle === 'cinematic') styledPrompt += ', cinematic atmosphere, dramatic volumetric lighting, highly realistic photorealistic render, 8k resolution';
      if (aiStyle === 'cyberpunk') styledPrompt += ', cyberpunk neon noir style, dark rain-slicked city streets, purple cyan glowing overlays, unreal engine 5 render';
      if (aiStyle === 'oil') styledPrompt += ', fine expressionist oil painting texture, rich textured brush strokes, colorful museum masterpiece';

      // Width and Heights depending on ration
      let width = 512;
      let height = 512;
      if (aiRatio === '16:9') { width = 960; height = 540; }
      if (aiRatio === '9:16') { width = 540; height = 960; }

      // Generate a random seed
      const seed = Math.floor(Math.random() * 999999);
      const url = `https://image.pollinations.ai/p/${encodeURIComponent(styledPrompt)}?width=${width}&height=${height}&seed=${seed}&nologo=true`;
      
      setGeneratedImgUrl(url);

      // Save to history
      onAddHistory({
        id: Math.random().toString(),
        toolName: 'AI Image Generator',
        toolId: tool.id,
        timestamp: new Date().toLocaleTimeString(),
        imageUrl: url,
        actionType: 'generated'
      });
    });
  };

  // --- 2. QR Code generator generator ---
  const triggerQrGeneration = () => {
    const encoded = encodeURIComponent(qrText);
    const colorClean = qrColor.replace('#', '');
    const bgClean = qrBg.replace('#', '');
    const url = `https://api.qrserver.com/v1/create-qr-code/?size=350x350&data=${encoded}&color=${colorClean}&bgcolor=${bgClean}`;
    setQrGeneratedUrl(url);
  };

  // --- 3. Palette Generator sampling ---
  const generateRandomPalette = () => {
    const hexChars = '0123456789ABCDEF';
    const randColors = Array.from({ length: 5 }, () => {
      let code = '#';
      for (let i = 0; i < 6; i++) {
        code += hexChars[Math.floor(Math.random() * 16)];
      }
      return code;
    });
    setExtractedPalette(randColors);
  };

  const handleCopyColorCode = (color: string) => {
    navigator.clipboard.writeText(color);
    setCopiedColor(color);
    setTimeout(() => setCopiedColor(null), 1200);
  };

  // --- 4. Signature Draw Pad canvas logics ---
  const getMousePos = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = signatureCanvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    
    let clientX = 0;
    let clientY = 0;
    
    if ('touches' in e) {
      if (e.touches.length === 0) return { x: 0, y: 0 };
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }
    
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const startSigDraw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = signatureCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    isDrawing.current = true;
    const pos = getMousePos(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
    ctx.strokeStyle = sigColor;
    ctx.lineWidth = sigWidth;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  };

  const drawSig = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing.current) return;
    const canvas = signatureCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pos = getMousePos(e);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  };

  const stopSigDraw = () => {
    isDrawing.current = false;
  };

  const clearSigCanvas = () => {
    const canvas = signatureCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const downloadSignature = () => {
    const canvas = signatureCanvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `pixelmint_digital_signature.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  // --- 5. Image Editor Core Canvas Processing ---
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        setOriginalImage(img);
        setPhotoLoaded(true);
        // Reset editor modifiers
        setBrightness(100);
        setContrast(100);
        setBlur(0);
        setGrayscale(0);
        setSepia(0);
        setSharpen(0);
        setRotation(0);
        setHFlip(false);
        setVFlip(false);
        setTopMemeText('');
        setBottomMemeText('');
        setWatermarkText('');
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  // Redraw Canvas periodically when dependencies modify
  useEffect(() => {
    if (!photoLoaded || !originalImage) return;
    redrawMainCanvas();
  }, [
    photoLoaded, originalImage, brightness, contrast, blur, grayscale, 
    sepia, sharpen, rotation, hFlip, vFlip, topMemeText, bottomMemeText, watermarkText
  ]);

  const redrawMainCanvas = () => {
    const canvas = displayCanvasRef.current;
    if (!canvas || !originalImage) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 1. Calculate Rotated canvas sizes
    const isRotated90or270 = rotation === 90 || rotation === 270;
    const dWidth = isRotated90or270 ? originalImage.height : originalImage.width;
    const dHeight = isRotated90or270 ? originalImage.width : originalImage.height;

    // Cap sizes to standard screens
    const maxDimension = 1400;
    let finalWidth = dWidth;
    let finalHeight = dHeight;
    if (dWidth > maxDimension || dHeight > maxDimension) {
      const ratio = Math.min(maxDimension / dWidth, maxDimension / dHeight);
      finalWidth = Math.round(dWidth * ratio);
      finalHeight = Math.round(dHeight * ratio);
    }

    canvas.width = finalWidth;
    canvas.height = finalHeight;

    // 2. Clear & Transform Context for rotates
    ctx.clearRect(0, 0, finalWidth, finalHeight);
    ctx.save();

    // Move to center of canvas frame
    ctx.translate(finalWidth / 2, finalHeight / 2);

    // Apply scaling flips
    const scaleX = hFlip ? -1 : 1;
    const scaleY = vFlip ? -1 : 1;
    ctx.scale(scaleX, scaleY);

    // Apply rotation angles
    ctx.rotate((rotation * Math.PI) / 180);

    // Draw the image centered
    const drawW = isRotated90or270 ? finalHeight : finalWidth;
    const drawH = isRotated90or270 ? finalWidth : finalHeight;

    // Apply standard image filter string values
    ctx.filter = `brightness(${brightness}%) contrast(${contrast}%) blur(${blur}px) grayscale(${grayscale}%) sepia(${sepia}%)`;

    ctx.drawImage(
      originalImage,
      -drawW / 2,
      -drawH / 2,
      drawW,
      drawH
    );

    // Restore to normal coordinates for overlay printing (meme text etc.)
    ctx.restore();

    // 3. Apply sharpening filter if active
    if (sharpen > 0) {
      applySharpenFilter(ctx, finalWidth, finalHeight, sharpen);
    }

    // 4. Print Meme annotations if requested
    if (topMemeText.trim()) {
      ctx.save();
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = Math.round(finalWidth * 0.012);
      ctx.font = `bold ${Math.round(finalWidth * 0.07)}px Impact, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.strokeText(topMemeText.toUpperCase(), finalWidth / 2, finalHeight * 0.05);
      ctx.fillText(topMemeText.toUpperCase(), finalWidth / 2, finalHeight * 0.05);
      ctx.restore();
    }

    if (bottomMemeText.trim()) {
      ctx.save();
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = Math.round(finalWidth * 0.012);
      ctx.font = `bold ${Math.round(finalWidth * 0.07)}px Impact, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.strokeText(bottomMemeText.toUpperCase(), finalWidth / 2, finalHeight * 0.95);
      ctx.fillText(bottomMemeText.toUpperCase(), finalWidth / 2, finalHeight * 0.95);
      ctx.restore();
    }

    // 5. Print Watermark label
    if (watermarkText.trim()) {
      ctx.save();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
      ctx.font = `bold ${Math.round(finalWidth * 0.045)}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      // Rotation watermark array
      ctx.translate(finalWidth / 2, finalHeight / 2);
      ctx.rotate(-Math.PI / 6);
      ctx.fillText(watermarkText.toUpperCase(), 0, 0);
      ctx.restore();
    }
  };

  // Convolution kernel sharpening helper
  const applySharpenFilter = (ctx: CanvasRenderingContext2D, w: number, h: number, amount: number) => {
    try {
      const imgData = ctx.getImageData(0, 0, w, h);
      const data = imgData.data;
      const copy = new Uint8ClampedArray(data);
      
      // Laplacians kernel metrics
      const k = [
        0, -1, 0,
        -1, 4 + amount, -1,
        0, -1, 0
      ];

      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const idx = (y * w + x) * 4;
          for (let c = 0; c < 3; c++) {
            let sum = 0;
            for (let ky = -1; ky <= 1; ky++) {
              for (let kx = -1; kx <= 1; kx++) {
                const pIdx = ((y + ky) * w + (x + kx)) * 4 + c;
                const kVal = k[(ky + 1) * 3 + (kx + 1)];
                sum += copy[pIdx] * kVal;
              }
            }
            // re-assign sharpened point values
            data[idx + c] = Math.max(0, Math.min(255, sum));
          }
        }
      }
      ctx.putImageData(imgData, 0, 0);
    } catch (_) {
      // Cross origin or sandbox limitations fallback
    }
  };

  // Trigger processed standard download
  const handleDownloadCanvasImage = () => {
    const canvas = displayCanvasRef.current;
    if (!canvas) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const ext = outputFormat === 'image/png' ? 'png' : outputFormat === 'image/webp' ? 'webp' : 'jpg';
      const url = canvas.toDataURL(outputFormat);
      
      const a = document.createElement('a');
      a.href = url;
      a.download = `pixelmint_edited_${tool.id}.${ext}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

      // Save to history list
      onAddHistory({
        id: Math.random().toString(),
        toolName: tool.name,
        toolId: tool.id,
        timestamp: new Date().toLocaleTimeString(),
        imageUrl: url,
        actionType: 'edited'
      });
    }, 450);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md overflow-y-auto pt-20 px-4 pb-12 flex justify-center items-center">
      
      <div className="max-w-5xl w-full rounded-3xl bg-slate-950 border border-slate-900 shadow-2xl overflow-hidden relative flex flex-col md:max-h-[90vh]">
        
        {/* Glow Header */}
        <div className="p-5 border-b border-slate-900 flex items-center justify-between bg-slate-900/10">
          <div className="flex items-center gap-3">
            <span className={`p-2 rounded-xl bg-gradient-to-tr ${tool.gradient} text-white shadow-lg`}>
              <Sparkles className="w-5 h-5" />
            </span>
            <div>
              <h3 className="font-display font-bold text-lg md:text-xl text-white">
                {tool.name} Workbench
              </h3>
              <p className="text-[10px] font-mono text-slate-500 tracking-wider">
                PixelMint Engine 2.1 • {tool.category.toUpperCase()} WORKSPACE
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-slate-900 border border-slate-850 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Close workbench"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Dynamic Loading Overlay */}
        {loading && (
          <div className="absolute inset-0 z-50 bg-slate-950/90 flex flex-col items-center justify-center gap-4">
            <div className="relative">
              <div className="w-16 h-16 rounded-full border-4 border-slate-900 border-t-brand-purple animate-spin" />
              <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-brand-cyan animate-pulse" />
            </div>
            <p className="font-mono text-xs text-brand-cyan uppercase tracking-wider animate-pulse">
              {loadingText}
            </p>
          </div>
        )}

        {/* Core Workspace scrollable content */}
        <div className="flex-grow p-4 md:p-6 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* ----- OPTION A: AI IMAGE GENERATOR WORKSPACE ----- */}
          {tool.id === 'ai-generator' && (
            <>
              {/* Left Control Columns */}
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                    Enter Text prompt ideas:
                  </label>
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="w-full h-32 rounded-xl bg-slate-950/80 border border-slate-900 focus:border-brand-purple p-3.5 text-xs text-slate-250 font-sans outline-none leading-relaxed transition-all"
                    placeholder="Describe what you want to synthesize..."
                  />
                </div>

                {/* Style Pickers */}
                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                    Visual Render Style:
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'cyberpunk', name: 'Cyberpunk Purple', icon: '⚡' },
                      { id: 'anime', name: 'Studio Anime', icon: '🌸' },
                      { id: 'cinematic', name: 'Cinematic Movie', icon: '🎬' },
                      { id: 'oil', name: 'Museum Oil Painting', icon: '🎨' },
                    ].map((st) => (
                      <button
                        key={st.id}
                        onClick={() => setAiStyle(st.id)}
                        className={`p-3 rounded-xl border text-xs font-semibold font-display text-left flex items-center gap-2 transition-all cursor-pointer ${
                          aiStyle === st.id
                            ? 'border-brand-purple bg-brand-purple/10 text-white'
                            : 'border-slate-900 bg-slate-900/10 text-slate-400 hover:text-white'
                        }`}
                      >
                        <span>{st.icon}</span> {st.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Ratios selection */}
                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                    Model Aspect Ratio:
                  </label>
                  <div className="flex gap-2">
                    {(['1:1', '16:9', '9:16'] as const).map((ratio) => (
                      <button
                        key={ratio}
                        onClick={() => setAiRatio(ratio)}
                        className={`flex-1 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                          aiRatio === ratio
                            ? 'border-brand-cyan bg-brand-cyan/10 text-white'
                            : 'border-slate-900 bg-slate-900/10 text-slate-400 hover:text-white'
                        }`}
                      >
                        {ratio}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={handleGenerateAiImage}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-purple via-brand-pink to-brand-cyan font-display font-bold text-xs tracking-wider uppercase text-white shadow-lg cursor-pointer"
                  >
                    Generate Image Masterwork
                  </button>
                </div>
              </div>

              {/* Right Render output viewport */}
              <div className="lg:col-span-7 flex flex-col justify-between items-center bg-slate-900/10 border border-slate-900 p-5 rounded-2xl relative min-h-[300px]">
                {generatedImgUrl ? (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-4">
                    <div className="relative max-h-[400px] overflow-hidden rounded-xl border border-slate-800 shadow-2xl">
                      <img
                        src={generatedImgUrl}
                        alt="AI Generation output"
                        className="max-h-[350px] object-contain pointer-events-auto"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    {/* Action indicators */}
                    <div className="flex gap-3">
                      <a
                        href={generatedImgUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-brand-cyan hover:bg-brand-cyan/90 text-slate-950 rounded-xl text-xs font-bold font-display flex items-center gap-1.5"
                      >
                        <Download className="w-4 h-4" /> Download Artwork
                      </a>
                      <button
                        onClick={handleGenerateAiImage}
                        className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white border border-slate-850 rounded-xl text-xs font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <RefreshCw className="w-4 h-4" /> Mutate Prompt
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="m-auto text-center py-10">
                    <div className="w-16 h-16 rounded-full bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center text-brand-purple mx-auto mb-4 animate-bounce">
                      <Cpu className="w-7 h-7" />
                    </div>
                    <h4 className="font-display font-bold text-white text-sm">Prism GPU Neural Core Ready</h4>
                    <p className="text-slate-550 text-slate-500 text-xs font-sans mt-1">
                      Configure your prompts, choose ratios and styles, and hit render!
                    </p>
                  </div>
                )}
                {/* Footer security badge */}
                <div className="w-full text-center text-[9px] font-mono text-slate-500 mt-4 leading-relaxed">
                  PixelMint AI incorporates free public Pollinations nodes of Stable Diffusion / Flux without credit requisites.
                </div>
              </div>
            </>
          )}

          {/* ----- OPTION B: QR CODE GENERATOR WORKSPACE ----- */}
          {tool.id === 'qr-generator' && (
            <>
              {/* Left Control Columns */}
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                    Enter Text or Target URL:
                  </label>
                  <input
                    type="text"
                    value={qrText}
                    onChange={(e) => setQrText(e.target.value)}
                    className="w-full rounded-xl bg-slate-950/80 border border-slate-900 focus:border-brand-purple p-3 text-xs text-white font-mono outline-none transition-all"
                    placeholder="https://mywebsite.com"
                  />
                </div>

                {/* Color choices */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                      Foreground:
                    </label>
                    <div className="flex gap-2 items-center">
                      <input
                        type="color"
                        value={qrColor}
                        onChange={(e) => setQrColor(e.target.value)}
                        className="w-10 h-10 rounded bg-transparent border-0 outline-none cursor-pointer"
                      />
                      <span className="text-xs font-mono text-slate-300">{qrColor}</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                      Background:
                    </label>
                    <div className="flex gap-2 items-center">
                      <input
                        type="color"
                        value={qrBg}
                        onChange={(e) => setQrBg(e.target.value)}
                        className="w-10 h-10 rounded bg-transparent border-0 outline-none cursor-pointer"
                      />
                      <span className="text-xs font-mono text-slate-300">{qrBg}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={triggerQrGeneration}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-cyan to-brand-purple font-display font-bold text-xs tracking-wider uppercase text-white shadow-lg cursor-pointer animate-pulse"
                  >
                    Build Scannable Array
                  </button>
                </div>
              </div>

              {/* Right Output */}
              <div className="lg:col-span-7 flex flex-col items-center justify-center bg-slate-900/10 border border-slate-900 p-8 rounded-2xl relative min-h-[300px]">
                {qrGeneratedUrl && (
                  <div className="text-center space-y-4">
                    <div className="p-4 bg-white rounded-xl shadow-2xl inline-block">
                      <img
                        src={qrGeneratedUrl}
                        alt="Generated QR Code"
                        className="w-48 h-48 pointer-events-auto"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <a
                        href={qrGeneratedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-brand-purple text-white rounded-md text-xs font-semibold inline-flex items-center gap-1.5"
                      >
                        <Download className="w-4.5 h-4.5" /> Download QR Code PNG
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}

          {/* ----- OPTION C: DIGITAL SIGNATURE WORKSPACE ----- */}
          {tool.id === 'signature-maker' && (
            <>
              {/* Left controls */}
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                    Select Ink Color:
                  </label>
                  <div className="flex gap-2">
                    {['#06b6d4', '#a855f7', '#ec4899', '#ffffff', '#10b981'].map((c) => (
                      <button
                        key={c}
                        onClick={() => setSigColor(c)}
                        className={`w-9 h-9 rounded-full border cursor-pointer relative flex items-center justify-center transition-transform hover:scale-110`}
                        style={{ backgroundColor: c }}
                      >
                        {sigColor === c && <Check className="w-4 h-4 text-slate-950" />}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                    Stroke Sweep Weight: {sigWidth}px
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={sigWidth}
                    onChange={(e) => setSigWidth(Number(e.target.value))}
                    className="w-full accent-brand-cyan cursor-ew-resize"
                  />
                </div>

                <div className="flex gap-3 pt-6">
                  <button
                    onClick={clearSigCanvas}
                    className="flex-1 py-2.5 rounded-xl bg-slate-900 border border-slate-850 text-slate-300 text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Clear Blackboard
                  </button>
                  <button
                    onClick={downloadSignature}
                    className="flex-1 py-2.5 rounded-xl bg-brand-pink text-white text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" /> Save Transparent Ink
                  </button>
                </div>
              </div>

              {/* Drawing Board wrapper */}
              <div className="lg:col-span-7 flex flex-col items-center justify-center">
                <div className="text-center w-full">
                  <label className="block text-xs font-mono text-slate-500 uppercase tracking-widest mb-2.5">
                    Sign Draw Pad (Touch or Mouse)
                  </label>
                  <canvas
                    ref={signatureCanvasRef}
                    width={450}
                    height={240}
                    onMouseDown={startSigDraw}
                    onMouseMove={drawSig}
                    onMouseUp={stopSigDraw}
                    onMouseLeave={stopSigDraw}
                    onTouchStart={startSigDraw}
                    onTouchMove={drawSig}
                    onTouchEnd={stopSigDraw}
                    className="w-full max-w-lg aspect-[16/9] border border-dashed border-slate-800 bg-slate-950 rounded-2xl cursor-crosshair relative shadow-inner"
                    style={{ touchAction: 'none' }}
                  />
                  <p className="text-[10px] font-mono text-slate-600 mt-2">
                    Draw curve lines. Your ink will export as a clean, high-contrast Alpha PNG.
                  </p>
                </div>
              </div>
            </>
          )}

          {/* ----- OPTION D: CENTRAL SMART CANVAS STUDIO (For Crop, Rotate, Compress, webp, watermark etc.) ----- */}
          {tool.id !== 'ai-generator' && tool.id !== 'qr-generator' && tool.id !== 'signature-maker' && (
            <>
              {/* Left control panel bars */}
              <div className="lg:col-span-5 space-y-4">
                
                {/* Upload Section trigger */}
                <div className="p-4 bg-slate-900/10 border border-slate-900 rounded-2xl">
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                    Upload Target Image:
                  </label>
                  
                  <div className="relative border-2 border-dashed border-slate-800 hover:border-brand-purple/60 rounded-xl p-4 text-center cursor-pointer transition-colors group">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="absolute inset-0 opacity-0 w-full h-full cursor-pointer z-10"
                    />
                    <Upload className="w-6 h-6 text-brand-purple mx-auto mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-[11px] font-semibold text-slate-300 block">
                      {photoLoaded ? 'Swap Loaded Photo' : 'Select Photo / Drag & Drop'}
                    </span>
                    <span className="text-[9px] text-slate-500 font-mono mt-1 block">
                      PNG, JPG, WEBP formats up to 10MB
                    </span>
                  </div>
                </div>

                {photoLoaded ? (
                  <div className="space-y-4 pt-1">
                    
                    {/* Rotational Actions */}
                    <div>
                      <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                        Rotate / Flip Layout:
                      </label>
                      <div className="grid grid-cols-4 gap-2 text-slate-300">
                        <button
                          onClick={() => setRotation((prev) => (prev + 270) % 360)}
                          className="p-2 bg-slate-900 rounded-xl hover:bg-slate-800 text-xs font-semibold border border-slate-850 cursor-pointer"
                        >
                          ↶ L90
                        </button>
                        <button
                          onClick={() => setRotation((prev) => (prev + 90) % 360)}
                          className="p-2 bg-slate-900 rounded-xl hover:bg-slate-800 text-xs font-semibold border border-slate-850 cursor-pointer"
                        >
                          ↷ R90
                        </button>
                        <button
                          onClick={() => setHFlip((prev) => !prev)}
                          className="p-2 bg-slate-900 rounded-xl hover:bg-slate-800 text-xs font-semibold border border-slate-850 cursor-pointer flex items-center justify-center"
                        >
                          <FlipHorizontal className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setVFlip((prev) => !prev)}
                          className="p-2 bg-slate-900 rounded-xl hover:bg-slate-800 text-xs font-semibold border border-slate-850 cursor-pointer flex items-center justify-center"
                          style={{ transform: 'rotate(90deg)' }}
                        >
                          <FlipHorizontal className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Modifiers Sliders controls */}
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-xs font-mono text-slate-450 tracking-wider">
                          <span>Brightness:</span>
                          <span>{brightness}%</span>
                        </div>
                        <input
                          type="range"
                          min="30"
                          max="200"
                          value={brightness}
                          onChange={(e) => setBrightness(Number(e.target.value))}
                          className="w-full h-1 accent-brand-purple bg-slate-900 cursor-ew-resize rounded-lg"
                        />
                      </div>

                      <div>
                        <div className="flex justify-between text-xs font-mono text-slate-450 tracking-wider">
                          <span>Contrast Adjustment:</span>
                          <span>{contrast}%</span>
                        </div>
                        <input
                          type="range"
                          min="30"
                          max="200"
                          value={contrast}
                          onChange={(e) => setContrast(Number(e.target.value))}
                          className="w-full h-1 accent-brand-cyan bg-slate-900 cursor-ew-resize rounded-lg"
                        />
                      </div>

                      <div>
                        <div className="flex justify-between text-xs font-mono text-slate-450 tracking-wider">
                          <span>Gaussian Blur Layer:</span>
                          <span>{blur}px</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="15"
                          value={blur}
                          onChange={(e) => setBlur(Number(e.target.value))}
                          className="w-full h-1 accent-brand-pink bg-slate-900 cursor-ew-resize rounded-lg"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3 pt-2">
                        <div>
                          <div className="flex justify-between text-[11px] font-mono text-slate-450">
                            <span>Grayscale Scale:</span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={grayscale}
                            onChange={(e) => setGrayscale(Number(e.target.value))}
                            className="w-full accent-slate-400 cursor-ew-resize"
                          />
                        </div>

                        <div>
                          <div className="flex justify-between text-[11px] font-mono text-slate-450">
                            <span>Sepia Chromatic:</span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={sepia}
                            onChange={(e) => setSepia(Number(e.target.value))}
                            className="w-full accent-amber-500 cursor-ew-resize"
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-xs font-mono text-slate-450 tracking-wider">
                          <span>Neural Sharpen Weight:</span>
                          <span>{sharpen} units</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="5"
                          value={sharpen}
                          onChange={(e) => setSharpen(Number(e.target.value))}
                          className="w-full h-1 accent-white bg-slate-900 cursor-ew-resize rounded-lg"
                        />
                      </div>
                    </div>

                    {/* Meme Overlay & Watermarks typography */}
                    <div className="space-y-2 pt-2 border-t border-slate-900">
                      <span className="block text-[11px] font-mono text-slate-450">Meme Typography Layer:</span>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="TOP MEME TEXT"
                          value={topMemeText}
                          onChange={(e) => setTopMemeText(e.target.value)}
                          className="w-full px-2.5 py-1.5 bg-slate-950 border border-slate-900 rounded-lg text-xs placeholder-slate-600 outline-none text-white font-sans"
                        />
                        <input
                          type="text"
                          placeholder="BOTTOM MEME TEXT"
                          value={bottomMemeText}
                          onChange={(e) => setBottomMemeText(e.target.value)}
                          className="w-full px-2.5 py-1.5 bg-slate-950 border border-slate-900 rounded-lg text-xs placeholder-slate-600 outline-none text-white font-sans"
                        />
                      </div>

                      <div className="pt-1">
                        <input
                          type="text"
                          placeholder="EMBOSS WATERMARK TEXT"
                          value={watermarkText}
                          onChange={(e) => setWatermarkText(e.target.value)}
                          className="w-full px-2.5 py-1.5 bg-slate-950 border border-slate-900 rounded-lg text-xs placeholder-slate-600 outline-none text-white font-sans"
                        />
                      </div>
                    </div>

                    {/* Formats convert selector */}
                    <div className="pt-3 border-t border-slate-900 flex items-center justify-between">
                      <span className="text-xs font-mono text-slate-400">Target Export Format:</span>
                      <select
                        value={outputFormat}
                        onChange={(e: any) => setOutputFormat(e.target.value)}
                        className="bg-slate-950 text-xs font-semibold text-white border border-slate-900 rounded-lg px-2 py-1 outline-none"
                      >
                        <option value="image/png">Lossless PNG</option>
                        <option value="image/jpeg">RGB Solid Jpeg</option>
                        <option value="image/webp">Google WEBP</option>
                      </select>
                    </div>

                    {/* Main Export Action trigger */}
                    <div className="pt-3">
                      <button
                        onClick={handleDownloadCanvasImage}
                        className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-cyan to-brand-purple font-display font-bold text-xs tracking-wider uppercase text-white shadow-xl cursor-pointer"
                      >
                        Process & Download Output File
                      </button>
                    </div>

                  </div>
                ) : (
                  <div className="p-5 text-center text-xs font-sans text-slate-500 leading-normal">
                    Please upload an imagery resource utilizing the selector above to unlock canvas parameters.
                  </div>
                )}
              </div>

              {/* Right Output Viewport carrying the Canvas element */}
              <div className="lg:col-span-7 flex flex-col justify-center items-center bg-slate-900/10 border border-slate-900 p-4 rounded-2xl relative min-h-[350px]">
                {photoLoaded ? (
                  <div className="max-w-full overflow-auto max-h-[420px] flex items-center justify-center p-2 rounded bg-slate-950">
                    <canvas
                      ref={displayCanvasRef}
                      className="max-w-full object-contain shadow-2xl rounded"
                    />
                  </div>
                ) : (
                  <div className="m-auto text-center py-12">
                    <div className="w-14 h-14 rounded-full bg-slate-900 flex items-center justify-center mx-auto mb-3 border border-slate-850">
                      <Paintbrush className="w-6 h-6 text-brand-purple" />
                    </div>
                    <h4 className="font-display font-medium text-white text-sm">Visual Stage Empty</h4>
                    <p className="text-xs text-slate-505 text-slate-500 font-sans mt-1">
                      Your original pixels will render in high fidelity on this canvas view.
                    </p>
                  </div>
                )}

                {/* Footer specs details indicators */}
                {photoLoaded && originalImage && (
                  <div className="w-full text-center text-[10px] font-mono text-brand-cyan mt-3 leading-snug">
                    Resized Workspace Canvas: {displayCanvasRef.current?.width || 0}px x {displayCanvasRef.current?.height || 0}px • Originals: {originalImage.width}px x {originalImage.height}px
                  </div>
                )}
              </div>
            </>
          )}

        </div>

      </div>
    </div>
  );
}
