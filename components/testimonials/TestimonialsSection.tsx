'use client';

import { useState, useRef } from 'react';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize2, 
  Star, 
  ExternalLink, 
  Quote, 
  CheckCircle2, 
  Sparkles,
  Award
} from 'lucide-react';

interface ClientReview {
  id: string;
  name: string;
  role: string;
  company: string;
  metric: string;
  metricLabel: string;
  comment: string;
  rating: number;
}

const otherReviews: ClientReview[] = [
  {
    id: 'crumbs-and-coffee',
    name: 'Artisanal Roastery Team',
    role: 'Founder & Head of Operations',
    company: 'Crumbs & Coffee',
    metric: '+180%',
    metricLabel: 'Table Bookings Increase',
    comment: 'The interactive 3D coffee bean visualizer and effortless reservation flow set us completely apart from competitors. Customers constantly compliment the website aesthetic.',
    rating: 5,
  },
  {
    id: 'sri-kungumayi-traders',
    name: 'Executive Management',
    role: 'Managing Director',
    company: 'Sri Kungumayi Traders',
    metric: '3.5×',
    metricLabel: 'B2B RFQ Lead Conversion',
    comment: 'Sumya Tech Studios streamlined our industrial textile catalog into an automated pan-India quotation pipeline. The speed and polish of the site are world-class.',
    rating: 5,
  },
];

export function TestimonialsSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showControls, setShowControls] = useState(true);

  // Toggle Play / Pause
  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  // Toggle Mute / Sound
  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  // Fullscreen
  const toggleFullscreen = () => {
    if (!videoRef.current) return;
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      videoRef.current.requestFullscreen();
    }
  };

  // Track Video Time
  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    setCurrentTime(videoRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    if (!videoRef.current) return;
    setDuration(videoRef.current.duration);
  };

  // Click scrubber to seek
  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressRef.current || !videoRef.current || !duration) return;
    const rect = progressRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const seekFraction = Math.max(0, Math.min(1, clickX / rect.width));
    videoRef.current.currentTime = seekFraction * duration;
    setCurrentTime(seekFraction * duration);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <section id="testimonials" className="relative py-24 px-4 md:px-8 overflow-hidden transition-colors duration-300 scroll-mt-24">
      {/* Ambient background glows */}
      <div className="ambient-glow-1 top-10 left-1/4 pointer-events-none opacity-40" />
      <div className="ambient-glow-2 bottom-10 right-1/4 pointer-events-none opacity-40" />

      <div className="max-w-7xl mx-auto z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-none glass-panel border border-luxury-lavender/30 text-[11px] font-bold tracking-widest text-[#3B0764] dark:text-purple-300 uppercase mb-4 shadow-glass-silk">
              <Sparkles className="w-3.5 h-3.5 text-pink-500" />
              <span>OUR HAPPY CLIENTS</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-ebony dark:text-silk-100 leading-tight">
              HEAR DIRECTLY FROM <br />
              <span className="text-gradient-hero italic font-normal">OUR HAPPY CLIENTS.</span>
            </h2>
          </div>
          <p className="text-ebony-muted dark:text-text-secondary text-sm md:text-base max-w-lg font-medium leading-relaxed">
            Real feedback, authentic client reviews, and verified results from founders and institutions who transformed their digital presence with Sumya Tech Studios.
          </p>
        </div>

        {/* Featured Video Spotlight: Toppers Academy */}
        <div className="relative p-6 sm:p-8 md:p-12 rounded-none bg-gradient-to-b from-white/95 via-purple-50/30 to-white/90 dark:from-[#130E26]/90 dark:via-[#110A22]/90 dark:to-[#0A0714]/90 border border-purple-900/15 dark:border-purple-500/20 shadow-[0_20px_50px_-15px_rgba(59,7,100,0.08)] mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left: Video Player (Portrait 9:16 optimized) */}
            <div className="lg:col-span-5 flex justify-center">
              <div 
                className="relative w-full max-w-[340px] aspect-[9/16] rounded-none overflow-hidden bg-black border-2 border-purple-900/20 dark:border-purple-500/30 shadow-2xl group flex flex-col justify-end"
                onMouseEnter={() => setShowControls(true)}
              >
                {/* HTML5 Video Element */}
                <video
                  ref={videoRef}
                  src="/testimonials/ToppersAcademy.mp4"
                  playsInline
                  preload="metadata"
                  onTimeUpdate={handleTimeUpdate}
                  onLoadedMetadata={handleLoadedMetadata}
                  onEnded={() => setIsPlaying(false)}
                  onClick={togglePlay}
                  className="absolute inset-0 w-full h-full object-cover cursor-pointer"
                />

                {/* Top Overlay Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-20 pointer-events-none">
                  <div className="px-3 py-1 bg-black/75 backdrop-blur-md text-white text-[10px] font-bold tracking-widest uppercase rounded-none border border-white/20 flex items-center gap-1.5 shadow-lg">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>CLIENT REVIEW</span>
                  </div>
                  <div className="px-2.5 py-1 bg-[#3B0764]/90 backdrop-blur-md text-pink-200 text-[10px] font-bold tracking-wider uppercase border border-pink-500/30">
                    Toppers Academy
                  </div>
                </div>

                {/* Center Big Play Button (shown when paused or hovered) */}
                {!isPlaying && (
                  <button
                    onClick={togglePlay}
                    aria-label="Play testimonial video"
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-[#3B0764]/90 hover:bg-[#3B0764] text-white flex items-center justify-center shadow-2xl border border-white/30 transition-all duration-300 hover:scale-110 z-20 cursor-pointer"
                  >
                    <Play className="w-7 h-7 translate-x-0.5 text-pink-200 fill-pink-200" />
                  </button>
                )}

                {/* Bottom Custom Video Control Bar */}
                <div className={`relative z-20 p-4 bg-gradient-to-t from-black/95 via-black/70 to-transparent transition-opacity duration-300 ${showControls || !isPlaying ? 'opacity-100' : 'opacity-0'}`}>
                  {/* Progress Scrubber */}
                  <div
                    ref={progressRef}
                    onClick={handleSeek}
                    className="relative w-full h-1.5 bg-white/20 hover:h-2 transition-all cursor-pointer rounded-none mb-3"
                  >
                    <div
                      className="absolute top-0 left-0 h-full bg-gradient-to-r from-pink-500 to-purple-500"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>

                  {/* Controls Row */}
                  <div className="flex items-center justify-between text-white text-xs">
                    <div className="flex items-center gap-3">
                      {/* Play / Pause Toggle */}
                      <button
                        onClick={togglePlay}
                        className="p-1 hover:text-pink-300 transition-colors focus:outline-none cursor-pointer"
                        aria-label={isPlaying ? 'Pause' : 'Play'}
                      >
                        {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                      </button>

                      {/* Sound Toggle */}
                      <button
                        onClick={toggleMute}
                        className="p-1 hover:text-pink-300 transition-colors focus:outline-none cursor-pointer"
                        aria-label={isMuted ? 'Unmute' : 'Mute'}
                      >
                        {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
                      </button>

                      {/* Time display */}
                      <span className="text-[11px] font-mono text-zinc-300">
                        {formatTime(currentTime)} / {formatTime(duration || 63)}
                      </span>
                    </div>

                    {/* Fullscreen */}
                    <button
                      onClick={toggleFullscreen}
                      className="p-1 hover:text-pink-300 transition-colors focus:outline-none cursor-pointer"
                      aria-label="Toggle Fullscreen"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Client Details & Quote Dossier */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div>
                {/* Verified Client Badge & Stars */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-none bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-500/40 text-emerald-800 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>Verified Client Story</span>
                  </div>

                  {/* 5-Star Rating */}
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-500 fill-amber-500" />
                    ))}
                    <span className="ml-1.5 text-xs font-bold text-ebony dark:text-silk-100">5.0 / 5.0</span>
                  </div>
                </div>

                {/* Client Heading */}
                <h3 className="font-serif text-3xl md:text-4xl font-bold text-purple-950 dark:text-white mb-2">
                  Toppers Academy
                </h3>
                <p className="text-xs md:text-sm font-bold uppercase tracking-wider text-pink-600 dark:text-pink-400 mb-6">
                  Premier NEET Coaching & Educational Institute Platform
                </p>

                {/* Big Quote Block */}
                <div className="relative p-6 rounded-none glass-panel border border-purple-500/20 bg-white/60 dark:bg-black/30 mb-6">
                  <Quote className="w-8 h-8 text-purple-400/30 mb-2" />
                  <p className="font-serif text-base sm:text-lg md:text-xl text-purple-950 dark:text-purple-100 italic font-medium leading-relaxed">
                    “Sumya Tech Studios completely reimagined our digital presence. They transformed our online admissions enquiry system, showcased our State 1st Rank toppers with stunning clarity, and built an ultra-fast platform that our students and parents love.”
                  </p>
                </div>

                {/* Key Impact Metrics */}
                <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6">
                  <div className="p-3.5 sm:p-4 rounded-none glass-panel border border-purple-900/10 dark:border-white/10 text-center">
                    <div className="font-serif text-xl sm:text-2xl font-bold text-gradient-hero">10×</div>
                    <div className="text-[10px] sm:text-xs text-ebony-muted dark:text-zinc-400 font-semibold uppercase mt-0.5">Enquiry Boost</div>
                  </div>
                  <div className="p-3.5 sm:p-4 rounded-none glass-panel border border-purple-900/10 dark:border-white/10 text-center">
                    <div className="font-serif text-xl sm:text-2xl font-bold text-gradient-hero">&lt;0.5s</div>
                    <div className="text-[10px] sm:text-xs text-ebony-muted dark:text-zinc-400 font-semibold uppercase mt-0.5">Page Load Speed</div>
                  </div>
                  <div className="p-3.5 sm:p-4 rounded-none glass-panel border border-purple-900/10 dark:border-white/10 text-center">
                    <div className="font-serif text-xl sm:text-2xl font-bold text-gradient-hero">#1</div>
                    <div className="text-[10px] sm:text-xs text-ebony-muted dark:text-zinc-400 font-semibold uppercase mt-0.5">State Rank Portal</div>
                  </div>
                </div>

                {/* Highlight Points */}
                <div className="space-y-2 pt-2 border-t border-purple-900/10 dark:border-white/10">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-purple-950 dark:text-zinc-200">
                    <CheckCircle2 className="w-4 h-4 text-pink-600 dark:text-pink-400 flex-shrink-0" />
                    <span>Live automated student admission enquiry capture system</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-purple-950 dark:text-zinc-200">
                    <CheckCircle2 className="w-4 h-4 text-pink-600 dark:text-pink-400 flex-shrink-0" />
                    <span>State 1st Rank student achievements & Mind Dynamics curriculum spotlight</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <a
                  href="https://www.toppersacademytup.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto py-3.5 px-8 bg-gradient-to-r from-[#3B0764] to-purple-800 hover:from-purple-900 hover:to-purple-950 text-white rounded-none text-xs font-extrabold tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2.5 shadow-md group/btn"
                >
                  <span>Visit Toppers Academy Live</span>
                  <ExternalLink className="w-4 h-4 text-pink-300 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </a>

                <button
                  onClick={togglePlay}
                  className="w-full sm:w-auto py-3 px-6 rounded-none glass-panel border border-purple-500/30 text-purple-950 dark:text-purple-200 hover:bg-purple-100/50 dark:hover:bg-purple-900/40 text-xs font-bold tracking-wider uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current text-pink-500" />
                  <span>{isPlaying ? 'Pause Video Review' : 'Watch Video Review'}</span>
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Supporting Client Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {otherReviews.map((rev) => (
            <div
              key={rev.id}
              className="p-6 md:p-8 rounded-none glass-panel border border-purple-900/10 dark:border-purple-500/20 bg-white/70 dark:bg-ebony-light/70 shadow-glass-silk flex flex-col justify-between hover:border-purple-500/40 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    ))}
                  </div>
                  <div className="text-right">
                    <span className="font-serif text-lg font-bold text-gradient-hero">{rev.metric}</span>
                    <span className="block text-[10px] text-ebony-muted dark:text-zinc-400 font-medium">{rev.metricLabel}</span>
                  </div>
                </div>

                <p className="font-serif text-sm md:text-base text-purple-950 dark:text-zinc-200 italic leading-relaxed mb-6">
                  “{rev.comment}”
                </p>
              </div>

              <div className="pt-4 border-t border-purple-900/10 dark:border-white/10 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-xs md:text-sm text-purple-950 dark:text-white">
                    {rev.name}
                  </h4>
                  <p className="text-[11px] text-ebony-muted dark:text-zinc-400 font-medium">
                    {rev.role} · <span className="text-purple-700 dark:text-purple-300 font-bold">{rev.company}</span>
                  </p>
                </div>
                <Award className="w-5 h-5 text-purple-500/60" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
