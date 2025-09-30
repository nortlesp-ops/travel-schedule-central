
import React, { useState } from 'react';
import { fetchRouteOptions } from '../services/transportService';
import type { RouteOption, ScheduleItem } from '../types';
import { TransportType } from '../types';
import RouteResultItem from './RouteResultItem';
import { Shimmer } from './Shimmer';

interface RouteSearchProps {
  onAddRoute: (items: Omit<ScheduleItem, 'id'>[]) => void;
}

const RouteSearch: React.FC<RouteSearchProps> = ({ onAddRoute }) => {
  const [departure, setDeparture] = useState('');
  const [destination, setDestination] = useState('');
  const [routes, setRoutes] = useState<RouteOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setRoutes([]);
    try {
      const results = await fetchRouteOptions(departure, destination);
      setRoutes(results);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddRoute = (route: RouteOption) => {
    const newItem: Omit<ScheduleItem, 'id'> = {
      type: TransportType.TRAIN, // Defaulting to train, could be enhanced
      title: route.lineName,
      startTime: route.departureTime,
      endTime: route.arrivalTime,
      startLocation: route.startStation,
      endLocation: route.endStation,
      details: route.platform ? `Platform: ${route.platform}` : 'No platform info',
    };
    onAddRoute([newItem]);
    // Clear results after adding
    setRoutes([]);
    setDeparture('');
    setDestination('');
  };

  return (
    <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-2xl shadow-lg">
      <h3 className="text-xl font-bold mb-4 text-slate-100">Find a Route</h3>
      <form onSubmit={handleSearch} className="space-y-4">
        <div>
          <input
            type="text"
            value={departure}
            onChange={(e) => setDeparture(e.target.value)}
            placeholder="Departure (e.g., Tokyo Station)"
            required
            className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
          />
        </div>
        <div>
          <input
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Destination (e.g., Shinjuku Gyoen)"
            required
            className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2 px-4 bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-600 disabled:cursor-not-allowed rounded-md font-semibold transition"
        >
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>
      
      <div className="mt-6 space-y-3">
        {loading && (
          <>
            <Shimmer />
            <Shimmer />
            <Shimmer />
          </>
        )}
        {error && <p className="text-red-400 text-sm bg-red-900/30 p-3 rounded-md">{error}</p>}
        {routes.map((route, index) => (
          <RouteResultItem key={index} route={route} onAdd={() => handleAddRoute(route)} />
        ))}
      </div>
    </div>
  );
};

export default RouteSearch;
