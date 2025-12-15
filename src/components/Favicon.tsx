'use client';

import { useEffect } from 'react';

export default function Favicon() {
  useEffect(() => {
    const updateFavicon = () => {
      let link = document.querySelector("link[rel~='icon']") as HTMLLinkElement;
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
      }

      const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      
      if (isDark) {
        // Create a canvas to make the favicon whiter for dark theme
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.src = '/favicon.png';
        
        img.onload = () => {
          try {
            const canvas = document.createElement('canvas');
            canvas.width = img.width;
            canvas.height = img.height;
            const ctx = canvas.getContext('2d');
            
            if (ctx) {
              ctx.drawImage(img, 0, 0);
              const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
              const data = imageData.data;
              
              // Brighten and whiten the image for dark theme
              for (let i = 0; i < data.length; i += 4) {
                // Increase brightness and shift towards white
                const r = data[i];
                const g = data[i + 1];
                const b = data[i + 2];
                
                // Brighten and shift towards white (not full invert, just whiter)
                data[i] = Math.min(255, r + (255 - r) * 0.7);     // R - shift towards white
                data[i + 1] = Math.min(255, g + (255 - g) * 0.7); // G - shift towards white
                data[i + 2] = Math.min(255, b + (255 - b) * 0.7); // B - shift towards white
                // Keep alpha channel as is
              }
              
              ctx.putImageData(imageData, 0, 0);
              link.href = canvas.toDataURL();
            }
          } catch (error) {
            // Fallback to original favicon if canvas manipulation fails
            link.href = '/favicon.png';
          }
        };
        
        img.onerror = () => {
          link.href = '/favicon.png';
        };
      } else {
        link.href = '/favicon.png';
      }
    };

    updateFavicon();
    
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => updateFavicon();
    mediaQuery.addEventListener('change', handleChange);
    
    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  return null;
}

