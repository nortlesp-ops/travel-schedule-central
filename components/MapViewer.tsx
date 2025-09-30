
import React from 'react';

interface MapViewerProps {
  url: string;
}

const MapViewer: React.FC<MapViewerProps> = ({ url }) => {
  if (!url) {
    return null;
  }
  
  return (
    <div className="bg-slate-800/50 border border-slate-700 p-4 rounded-2xl shadow-lg">
      <h3 className="text-xl font-bold mb-4 text-slate-100">Route Map</h3>
      <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden">
        <iframe
          src={url}
          width="100%"
          height="450"
          className="border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Google My Map"
        ></iframe>
      </div>
    </div>
  );
};

export default MapViewer;
