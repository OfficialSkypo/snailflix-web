<?php
/**
 * Plugin Name: Snailflix Web App
 * Description: Snailflix web UI — React from jsDelivr, app from GitHub (OfficialSkypo/snailflix-web).
 * Version: 2.1.0
 * Author: Snaily Labs
 */

if (!defined('ABSPATH')) {
    exit;
}

function snailflix_web_shortcode() {
    ob_start();
    ?>
<!-- Snailflix v2.1 — paste in Avada Text/Code element (replaces [snailflix_web]) -->
<style>
:root {
          --snaily-green: #94de29;
          --bg-color: transparent; 
          --text-color: #ffffff;
        }

        .snailflix-responsive-wrapper {
          position: relative; width: 100%; min-height: 800px; max-height: none;
          background-color: var(--bg-color); border-radius: 12px;
          margin: 20px 0;
          font-size: 16px; 
        }

        .snailflix-responsive-wrapper *, .detail-overlay *, .video-overlay *, .splash-screen * { box-sizing: border-box; }

        .app-container {
          width: 100%; position: relative;
          background-color: var(--bg-color); color: var(--text-color); 
          font-family: inherit;
          display: flex; flex-direction: column; user-select: none;
        }

        .app-container::-webkit-scrollbar, 
        .app-container ::-webkit-scrollbar { display: none !important; width: 0 !important; }

        .header {
          position: absolute; top: 0; left: 0; width: 100%; padding: 40px 40px 20px 40px; z-index: 20;
          background: linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.4) 60%, transparent 100%);
          pointer-events: none; display: flex; justify-content: space-between; align-items: flex-start;
          border-radius: 12px 12px 0 0;
        }

        .logo-img { width: 110px; height: auto; filter: drop-shadow(0 4px 6px rgba(0,0,0,0.9)); opacity: 1; }

        .header-right { display: flex; align-items: center; gap: 15px; z-index: 30; pointer-events: auto; }
        .search-input {
          background: rgba(0,0,0,0.5); border: 1px solid rgba(255,255,255,0.2); color: white; padding: 8px 16px; border-radius: 30px; font-size: 14px;
          outline: none; width: 0; opacity: 0; transition: all 0.4s ease; backdrop-filter: blur(5px);
        }
        .search-input.active { width: 200px; opacity: 1; border-color: var(--snaily-green); background: rgba(0,0,0,0.8); }
        .search-icon { display: flex; align-items: center; justify-content: center; cursor: pointer; color: white; opacity: 0.9; transition: color 0.2s; }
        .search-icon:hover { color: var(--snaily-green); }

        .center-screen { height: 100%; display: flex; justify-content: center; align-items: center; color: #aaa; font-size: 16px; background: transparent; }
        
        .splash-screen { position: fixed; inset: 0; background: transparent; z-index: 2147483647; display: flex; align-items: center; justify-content: center; }

        .hero { position: relative; height: 60vh; min-height: 450px; display: flex; align-items: flex-end; overflow: hidden; flex-shrink: 0; border-radius: 12px; }
        .hero-video-bg { position: absolute; inset: 0; z-index: 0; opacity: 0.7; pointer-events: none; background: transparent;}
        .hero-video-bg iframe { width: 300%; height: 150%; margin-left: -100%; margin-top: -25%; pointer-events: none; border: none; }
        .hero-overlay-gradient { position: absolute; inset: 0; background: linear-gradient(to top, var(--bg-color) 0%, rgba(0,0,0,0.6) 40%, transparent 100%); z-index: 1; pointer-events: none; }

        .hero-content { position: relative; z-index: 2; padding: 0 40px 50px 40px; width: 100%; display: flex; flex-direction: column; align-items: flex-start; text-align: left; }
        .hero-title { font-size: clamp(32px, 5vw, 56px); font-weight: 900; text-transform: uppercase; line-height: 1; margin-bottom: 10px; text-shadow: 0 4px 15px rgba(0,0,0,1); letter-spacing: 1px; }
        .hero-author { color: var(--snaily-green); font-size: 14px; font-weight: 800; text-transform: uppercase; margin-bottom: 12px; text-shadow: 0 2px 5px black; letter-spacing: 2px; }
        .hero-desc { font-size: 16px; color: #eee; margin-bottom: 25px; text-shadow: 0 2px 4px black; line-height: 1.5; max-width: 60%; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }

        .play-btn { 
            background-color: var(--snaily-green); color: #000; border: none; padding: 12px 35px; font-size: 18px; font-weight: 800; 
            border-radius: 4px; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; box-shadow: 0 4px 15px rgba(0,0,0,0.5); 
            text-transform: uppercase; transition: all 0.2s ease; letter-spacing: 1px;
        }
        .play-btn:hover { background-color: #ffffff; transform: scale(1.05); }

        .rows-container { position: relative; z-index: 2; margin-top: -30px; flex: 1; }
        .row { margin-bottom: 40px; position: relative; }
        .row-header { padding-left: 40px; margin-bottom: 12px; }
        .row-title { font-size: 22px; font-weight: 800; color: #fff; text-shadow: 0 2px 4px rgba(0,0,0,0.8); }
        .row-content-wrapper { position: relative; display: flex; align-items: center; }
        .row-posters { display: flex; overflow-x: auto; gap: 15px; padding: 10px 40px; scroll-behavior: smooth; width: 100%; -webkit-overflow-scrolling: touch; }
        .scroll-btn { position: absolute; top: 10px; bottom: 10px; width: 50px; background: rgba(0,0,0,0.6); border: none; color: white; font-size: 32px; cursor: pointer; z-index: 10; display: flex; align-items: center; justify-content: center; opacity: 0; transition: all 0.3s; backdrop-filter: blur(2px); }
        .scroll-btn:hover { background: rgba(0,0,0,0.9); color: var(--snaily-green); font-size: 40px; }
        .scroll-btn.left { left: 0; border-top-right-radius: 8px; border-bottom-right-radius: 8px; }
        .scroll-btn.right { right: 0; border-top-left-radius: 8px; border-bottom-left-radius: 8px; }
        .row-content-wrapper:hover .scroll-btn { opacity: 1; }

        .poster { width: clamp(120px, 16vw, 180px); flex-shrink: 0; cursor: pointer; position: relative; transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94); border-radius: 6px; box-shadow: 0 4px 8px rgba(0,0,0,0.4); }
        .poster:hover { transform: scale(1.08) translateY(-5px); z-index: 5; box-shadow: 0 10px 20px rgba(0,0,0,0.8); border: 2px solid rgba(255,255,255,0.1); }
        .poster-img { width: 100%; aspect-ratio: 2/3; object-fit: cover; border-radius: 4px; display: block; }
        .series-badge { position: absolute; top: 8px; right: 8px; background: rgba(229, 9, 20, 0.9); color: white; font-size: 10px; padding: 3px 6px; border-radius: 3px; font-weight: 900; letter-spacing: 1px; backdrop-filter: blur(4px); }

        .detail-overlay { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: #000000; z-index: 2147483645; overflow-y: auto; animation: slideUp 0.4s cubic-bezier(0.2, 0.8, 0.2, 1); font-family: inherit; }
        
        .detail-hero { position: relative; height: 50%; min-height: 300px;}
        .detail-hero-img { width: 100%; height: 100%; object-fit: cover; mask-image: linear-gradient(to bottom, black 70%, transparent 100%); -webkit-mask-image: linear-gradient(to bottom, black 70%, transparent 100%); opacity: 0.8; }
        
        .detail-preview-container { position: absolute; inset: 0; overflow: hidden; mask-image: linear-gradient(to bottom, black 70%, transparent 100%); -webkit-mask-image: linear-gradient(to bottom, black 70%, transparent 100%); opacity: 0.8; pointer-events: none; z-index: 1; }
        .detail-preview-container iframe { width: 300%; height: 150%; margin-left: -100%; margin-top: -25%; pointer-events: none; border: none; }
        
        .detail-close { position: fixed; top: 30px; right: 30px; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; background: rgba(20,20,20,0.8); border-radius: 50%; border: 2px solid rgba(255,255,255,0.2); color: white; cursor: pointer; z-index: 50; backdrop-filter: blur(5px); transition: all 0.2s; }
        .detail-close:hover { background: white; color: black; transform: scale(1.1); }
        .detail-content { padding: 0 40px 40px 40px; margin-top: -60px; position: relative; z-index: 2; color: white; display: flex; flex-direction: column; align-items: flex-start; text-align: left; }
        .detail-title { font-size: 40px; font-weight: 900; line-height: 1; margin-bottom: 10px; text-shadow: 0 2px 4px black;}
        .detail-desc { font-size: 16px; color: #ddd; line-height: 1.6; margin-bottom: 30px; max-width: 80%; }
        .episode-list { margin-top: 30px; width: 100%; }
        .ep-header { font-size: 20px; font-weight: 800; margin-bottom: 15px; color: #fff; border-bottom: 1px solid rgba(255,255,255,0.2); padding-bottom: 10px; }
        .episode-item { display: flex; align-items: center; padding: 15px 20px; border-bottom: 1px solid rgba(255,255,255,0.1); cursor: pointer; transition: background 0.2s; border-radius: 4px; }
        .episode-item:hover { background: rgba(255,255,255,0.1); }
        .ep-number { font-size: 24px; color: #666; font-weight: 900; width: 50px; }
        .ep-title { flex: 1; font-weight: 600; font-size: 16px; color: #eee; }
        .ep-play { color: var(--snaily-green); opacity: 0; transition: opacity 0.2s; display: flex; align-items: center; }
        .episode-item:hover .ep-play { opacity: 1; }

        .video-overlay { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: black; z-index: 2147483647; display: block; overflow: hidden; font-family: inherit; }
        .video-overlay:fullscreen { width: 100vw; height: 100vh; display: block; background: black; }

        .player-wrapper { position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 1; pointer-events: auto; }
        .player-wrapper iframe { width: 100% !important; height: 100% !important; border: none; }
        
        .spinner-circle { width: 60px; height: 60px; border: 6px solid rgba(255,255,255,0.2); border-top: 6px solid var(--snaily-green); border-radius: 50%; animation: spin 1s linear infinite; }

        .footer { padding: 40px 20px 50px 20px; text-align: center; color: #555; font-size: 13px; background: transparent; z-index: 2; border-top: 1px solid rgba(255,255,255,0.1); margin-top: 30px; }
        .footer p { margin: 5px 0; }

        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        @keyframes slideUp { from { transform: translateY(100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
    html, body { margin: 0; padding: 0; background: #000; }
  </style>
<div id="snailflix-root" class="snailflix-responsive-wrapper" style="background:transparent;display:flex;align-items:center;justify-content:center;color:#fff;">
  <div style="text-align:center;">
    <div class="spinner-circle" style="margin:0 auto 20px auto;"></div>
    <p id="snailflix-loading-text" style="font-weight:bold;letter-spacing:2px;color:#94de29;font-size:16px;">LOADING SNAILFLIX...</p>
  </div>
</div>
<script>window.SNAILFLIX_CDN="https://cupido.snaily.games/cdn/snaily/snailflix";</script>
<script>
(function(){
  var R="https://cdn.jsdelivr.net/npm/react@17.0.2/umd/react.production.min.js";
  var D="https://cdn.jsdelivr.net/npm/react-dom@17.0.2/umd/react-dom.production.min.js";
  var A="https://cdn.jsdelivr.net/gh/OfficialSkypo/snailflix-web@1.0.0/snailflix-web-app.js";
  var L=document.getElementById("snailflix-loading-text");
  function fail(m){if(L)L.textContent=m;console.error("[Snailflix]",m);}
  function load(s,d){var e=document.createElement("script");e.src=s;e.async=false;e.onload=d;e.onerror=function(){fail("Snailflix: failed "+s);};(document.head||document.documentElement).appendChild(e);}
  load(R,function(){load(D,function(){if(typeof React==="undefined"){fail("React missing");return;}load(A,function(){});});});
})();
</script>
    <?php
    return ob_get_clean();
}

add_shortcode('snailflix_web', 'snailflix_web_shortcode');
