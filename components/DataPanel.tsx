import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { PLANETS } from '../constants';

export const DataPanel: React.FC = () => {
  // Map data for Recharts
  const data = PLANETS.map(p => ({
    name: p.name,
    Radius: p.radius,
    color: p.color
  }));

  return (
    <div className="absolute top-6 right-6 w-80 bg-black/40 backdrop-blur-xl border border-white/10 p-5 rounded-3xl hidden lg:block shadow-2xl z-10 pointer-events-none">
       <div className="flex items-center justify-between mb-4">
         <h2 className="text-xs font-bold text-white/70 uppercase tracking-[0.2em]">Relative Sizes</h2>
         <div className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse"></div>
       </div>
       
       <div className="h-56 w-full opacity-90">
         <ResponsiveContainer width="100%" height="100%">
           <BarChart data={data} layout="vertical" margin={{ top: 0, right: 10, left: 15, bottom: 0 }}>
             <XAxis type="number" hide />
             <YAxis 
               dataKey="name" 
               type="category" 
               axisLine={false} 
               tickLine={false} 
               tick={{ fill: '#888', fontSize: 11, fontWeight: 500 }} 
             />
             <Tooltip
               cursor={{ fill: 'rgba(255,255,255,0.05)' }}
               contentStyle={{ 
                 backgroundColor: 'rgba(0,0,0,0.8)', 
                 border: '1px solid rgba(255,255,255,0.1)', 
                 borderRadius: '12px', 
                 color: '#fff',
                 fontSize: '12px'
               }}
               itemStyle={{ color: '#fff' }}
             />
             <Bar dataKey="Radius" radius={[0, 4, 4, 0]} barSize={12}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
             </Bar>
           </BarChart>
         </ResponsiveContainer>
       </div>
    </div>
  );
};
