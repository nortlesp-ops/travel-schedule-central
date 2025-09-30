
import React, { useState } from 'react';

interface SettingsPageProps {
  currentUrl: string;
  onSave: (url: string) => void;
}

const SettingsPage: React.FC<SettingsPageProps> = ({ currentUrl, onSave }) => {
  const [url, setUrl] = useState(currentUrl);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(url);
  };

  return (
    <div className="max-w-2xl mx-auto bg-slate-800/50 p-8 rounded-2xl shadow-lg border border-slate-700">
      <h2 className="text-3xl font-bold mb-6 text-cyan-300">Settings</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="mapUrl" className="block text-sm font-medium text-slate-300 mb-2">
            Google My Map Embed URL
          </label>
          <input
            type="url"
            id="mapUrl"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Paste your map embed URL here"
            className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
          />
           <p className="text-xs text-slate-400 mt-2">
            Go to your Google My Map, click the three dots, select "Embed on my site", and copy the `src` URL from the iframe code.
          </p>
        </div>

        <div className="pt-4 flex justify-end">
          <button type="submit" className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 rounded-md font-semibold transition">
            Save Settings
          </button>
        </div>
      </form>

      <div className="mt-8 border-t border-slate-700 pt-6">
        <h3 className="text-xl font-semibold mb-4 text-slate-200">API Information</h3>
        <p className="text-slate-400">
            This application uses the Gemini API for route suggestions. The API key is configured securely through environment variables and is not accessible here.
        </p>
      </div>

    </div>
  );
};

export default SettingsPage;
