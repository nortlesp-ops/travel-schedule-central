
import React, { useState, useEffect } from 'react';
import type { ScheduleItem } from '../types';
import { TransportType } from '../types';
import { TRANSPORT_ICONS } from '../constants';

interface AddEditEventPageProps {
  itemToEdit: ScheduleItem | null;
  onSave: (item: ScheduleItem) => void;
  onCancel: () => void;
}

const AddEditEventPage: React.FC<AddEditEventPageProps> = ({ itemToEdit, onSave, onCancel }) => {
  const [item, setItem] = useState<Omit<ScheduleItem, 'id'> & { id?: string }>({
    title: '',
    type: TransportType.EVENT,
    startTime: '',
    endTime: '',
    startLocation: '',
    endLocation: '',
    details: '',
  });

  useEffect(() => {
    if (itemToEdit) {
      setItem({
          ...itemToEdit,
          startTime: itemToEdit.startTime ? new Date(itemToEdit.startTime).toISOString().slice(0, 16) : '',
          endTime: itemToEdit.endTime ? new Date(itemToEdit.endTime).toISOString().slice(0, 16) : ''
      });
    }
  }, [itemToEdit]);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setItem(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!item.title || !item.startTime || !item.endTime) {
        alert("Please fill in title, start time, and end time.");
        return;
    }
    onSave({
        ...item,
        id: item.id || Date.now().toString(),
        startTime: new Date(item.startTime).toISOString(),
        endTime: new Date(item.endTime).toISOString(),
    });
  };

  return (
    <div className="max-w-2xl mx-auto bg-slate-800/50 p-8 rounded-2xl shadow-lg border border-slate-700">
      <h2 className="text-3xl font-bold mb-6 text-cyan-300">{itemToEdit ? 'Edit Schedule Item' : 'Add New Schedule Item'}</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-slate-300 mb-1">Title</label>
          <input type="text" name="title" id="title" value={item.title} onChange={handleChange} required className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"/>
        </div>

        <div>
            <label htmlFor="type" className="block text-sm font-medium text-slate-300 mb-1">Type</label>
            <select name="type" id="type" value={item.type} onChange={handleChange} className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition">
                {Object.values(TransportType).map(type => (
                    <option key={type} value={type}>{type.charAt(0) + type.slice(1).toLowerCase()}</option>
                ))}
            </select>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="startTime" className="block text-sm font-medium text-slate-300 mb-1">Start Time</label>
            <input type="datetime-local" name="startTime" id="startTime" value={item.startTime} onChange={handleChange} required className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"/>
          </div>
          <div>
            <label htmlFor="endTime" className="block text-sm font-medium text-slate-300 mb-1">End Time</label>
            <input type="datetime-local" name="endTime" id="endTime" value={item.endTime} onChange={handleChange} required className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"/>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <label htmlFor="startLocation" className="block text-sm font-medium text-slate-300 mb-1">Start Location</label>
                <input type="text" name="startLocation" id="startLocation" value={item.startLocation} onChange={handleChange} className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"/>
            </div>
            <div>
                <label htmlFor="endLocation" className="block text-sm font-medium text-slate-300 mb-1">End Location</label>
                <input type="text" name="endLocation" id="endLocation" value={item.endLocation} onChange={handleChange} className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"/>
            </div>
        </div>

        <div>
          <label htmlFor="details" className="block text-sm font-medium text-slate-300 mb-1">Details (e.g., Platform, Line Name)</label>
          <textarea name="details" id="details" value={item.details} onChange={handleChange} rows={3} className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"></textarea>
        </div>

        <div className="flex justify-end space-x-4 pt-4">
          <button type="button" onClick={onCancel} className="px-6 py-2 bg-slate-600 hover:bg-slate-500 rounded-md font-semibold transition">Cancel</button>
          <button type="submit" className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 rounded-md font-semibold transition">Save</button>
        </div>

      </form>
    </div>
  );
};

export default AddEditEventPage;
