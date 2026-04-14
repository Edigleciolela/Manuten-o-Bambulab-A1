/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Settings2, 
  Printer, 
  Calendar, 
  Layers, 
  Wrench, 
  Plus, 
  Trash2, 
  Save, 
  LayoutDashboard, 
  Settings,
  X,
  ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MaintenanceRecord, ReplacedPart } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'maintenance' | 'settings'>('maintenance');
  const [records, setRecords] = useState<MaintenanceRecord[]>([]);
  
  const [machineId, setMachineId] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [type, setType] = useState<'preventiva' | 'corretiva'>('preventiva');
  const [parts, setParts] = useState<ReplacedPart[]>([
    { id: '1', component: 'Nozzle 0.4mm (Stainless Steel)', quantity: 1 }
  ]);
  const [observations, setObservations] = useState('');

  const addPart = () => {
    const newPart: ReplacedPart = {
      id: Math.random().toString(36).substr(2, 9),
      component: '',
      quantity: 1
    };
    setParts([...parts, newPart]);
  };

  const removePart = (id: string) => {
    setParts(parts.filter(p => p.id !== id));
  };

  const updatePart = (id: string, field: keyof ReplacedPart, value: string | number) => {
    setParts(parts.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const handleSave = () => {
    if (!machineId) {
      alert('Por favor, informe o nome da máquina.');
      return;
    }

    const record: MaintenanceRecord = {
      id: Math.random().toString(36).substr(2, 9),
      machineId,
      date,
      type,
      parts: [...parts],
      observations
    };
    
    setRecords([record, ...records]);
    
    // Reset form
    setMachineId('');
    setDate(new Date().toISOString().split('T')[0]);
    setType('preventiva');
    setParts([{ id: '1', component: '', quantity: 1 }]);
    setObservations('');
    
    alert('Registro salvo com sucesso!');
    setActiveTab('dashboard');
  };

  return (
    <div className="min-h-screen pb-24 font-sans">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-white border-b border-slate-200 shadow-sm px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Settings2 className="text-brand-orange w-6 h-6" />
          <h1 className="text-xl font-bold tracking-tight text-slate-900">Bambu Maintenance</h1>
        </div>
        <div className="w-8 h-8 rounded-full overflow-hidden bg-slate-200">
          <img 
            alt="User profile" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfKvLvFsuAriCrMsANWH_aFpVVhabPu9Hh3hr1TlEjzaCAPS_-RHv2H4Ak2lFHW5kwUR7nHAB8cXpa8tQuXkTqim8Ao86Zn8af3t8zMZ2BQ38zlB5BIWjgCQ150rhzhNHf97Y9iOERSqnUi5fqAn5mmKIpYZ1wy4wfnsibIClWtHXk7n436lm-amtaaRCbvhXzocYNHe8V2OC1NoPeuq6uEd3CtzjtbQwWGgdhapS68Kk3SO_0REUqqXVAR-hOXIunimoqXJmT1eA"
            referrerPolicy="no-referrer"
          />
        </div>
      </header>

      <main className="mt-20 px-4 max-w-2xl mx-auto">
        {activeTab === 'maintenance' && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            {/* Title Section */}
            <div className="mb-8">
              <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Nova Manutenção</h2>
              <p className="text-slate-500 text-sm">Registre os detalhes técnicos da intervenção.</p>
            </div>

            {/* Form Card */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-6 space-y-6">
                {/* Machine Selection (Now Editable) */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                    <Printer className="w-4 h-4 text-slate-400" />
                    Nome da Máquina
                  </label>
                  <input 
                    type="text"
                    placeholder="Ex: Bambu Lab A1-001"
                    value={machineId}
                    onChange={(e) => setMachineId(e.target.value)}
                    className="w-full h-12 bg-slate-50 border border-slate-200 rounded-lg px-4 text-slate-900 focus:ring-2 focus:ring-brand-orange focus:border-brand-orange transition-all outline-none"
                  />
                </div>

                {/* Date and Type Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      Data da Manutenção
                    </label>
                    <input 
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full h-12 bg-slate-50 border border-slate-200 rounded-lg px-4 text-slate-900 focus:ring-2 focus:ring-brand-orange focus:border-brand-orange transition-all outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                      <Layers className="w-4 h-4 text-slate-400" />
                      Tipo de Manutenção
                    </label>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setType('preventiva')}
                        className={`flex-1 py-3 rounded-lg border text-sm font-medium transition-all ${
                          type === 'preventiva' 
                            ? 'bg-brand-orange-light border-brand-orange text-brand-orange' 
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        Preventiva
                      </button>
                      <button
                        onClick={() => setType('corretiva')}
                        className={`flex-1 py-3 rounded-lg border text-sm font-medium transition-all ${
                          type === 'corretiva' 
                            ? 'bg-brand-orange-light border-brand-orange text-brand-orange' 
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        Corretiva
                      </button>
                    </div>
                  </div>
                </div>

                {/* Replaced Parts */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                      <Wrench className="w-4 h-4 text-slate-400" />
                      Peças Trocadas
                    </label>
                    <button 
                      onClick={addPart}
                      className="text-xs font-bold text-brand-orange hover:text-brand-orange-hover flex items-center gap-1 bg-brand-orange-light px-3 py-1.5 rounded-full transition-all active:scale-95"
                    >
                      <Plus className="w-3 h-3" />
                      Adicionar Peça
                    </button>
                  </div>
                  
                  <div className="space-y-3">
                    <AnimatePresence initial={false}>
                      {parts.map((part) => (
                        <motion.div 
                          key={part.id}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="grid grid-cols-12 gap-3 items-end p-4 bg-slate-50/50 rounded-xl border border-dashed border-slate-300"
                        >
                          <div className="col-span-7 space-y-1">
                            <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 px-1">Componente</span>
                            <input 
                              type="text"
                              placeholder="Nome da peça..."
                              value={part.component}
                              onChange={(e) => updatePart(part.id, 'component', e.target.value)}
                              className="w-full h-11 bg-white border border-slate-200 rounded-lg px-3 text-sm focus:ring-1 focus:ring-brand-orange outline-none"
                            />
                          </div>
                          <div className="col-span-3 space-y-1">
                            <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 px-1">Qtd</span>
                            <input 
                              type="number"
                              min="1"
                              value={part.quantity}
                              onChange={(e) => updatePart(part.id, 'quantity', parseInt(e.target.value) || 0)}
                              className="w-full h-11 bg-white border border-slate-200 rounded-lg px-3 text-sm focus:ring-1 focus:ring-brand-orange outline-none"
                            />
                          </div>
                          <div className="col-span-2 flex justify-end">
                            <button 
                              onClick={() => removePart(part.id)}
                              className="h-11 w-11 flex items-center justify-center text-slate-400 hover:text-red-500 transition-colors"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                    {parts.length === 0 && (
                      <p className="text-center text-[11px] text-slate-400 italic">Clique em "Adicionar Peça" para incluir mais componentes substituídos.</p>
                    )}
                  </div>
                </div>

                {/* Observations */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                    <Layers className="w-4 h-4 text-slate-400" />
                    Observações Técnicas
                  </label>
                  <textarea 
                    value={observations}
                    onChange={(e) => setObservations(e.target.value)}
                    placeholder="Descreva os problemas encontrados ou detalhes da lubrificação..."
                    className="w-full h-24 bg-slate-50 border border-slate-200 rounded-lg p-4 text-sm text-slate-900 focus:ring-2 focus:ring-brand-orange focus:border-brand-orange transition-all outline-none resize-none"
                  />
                </div>
              </div>

              {/* Footer Actions */}
              <div className="p-6 bg-slate-50 border-t border-slate-100 flex gap-3">
                <button 
                  onClick={handleSave}
                  className="flex-1 h-12 bg-brand-orange text-white font-bold rounded-xl hover:bg-brand-orange-hover active:scale-95 transition-all shadow-md shadow-orange-200 flex items-center justify-center gap-2"
                >
                  <Save className="w-5 h-5" />
                  Salvar Registro
                </button>
                <button 
                  onClick={() => {
                    setMachineId('');
                    setParts([{ id: '1', component: '', quantity: 1 }]);
                    setObservations('');
                  }}
                  className="px-6 h-12 bg-white text-slate-600 font-semibold rounded-xl border border-slate-200 hover:bg-slate-100 transition-colors"
                >
                  Limpar
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'dashboard' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="mb-8">
              <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Histórico de Manutenção</h2>
              <p className="text-slate-500 text-sm">Lista de máquinas que passaram por intervenção.</p>
            </div>

            <div className="space-y-4">
              <AnimatePresence mode="popLayout">
                {records.length === 0 ? (
                  <motion.div 
                    key="empty"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white p-12 rounded-2xl border border-dashed border-slate-200 text-center shadow-sm"
                  >
                    <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Printer className="w-8 h-8 text-slate-300" />
                    </div>
                    <p className="text-slate-500 font-medium">Nenhum registro encontrado.</p>
                    <button 
                      onClick={() => setActiveTab('maintenance')}
                      className="mt-4 text-brand-orange font-bold text-sm hover:text-brand-orange-hover transition-colors"
                    >
                      Criar nova manutenção
                    </button>
                  </motion.div>
                ) : (
                  records.map((record, index) => (
                    <motion.div 
                      key={record.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ delay: index * 0.05 }}
                      className="group bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-brand-orange/30 transition-all duration-300 relative overflow-hidden"
                    >
                      {/* Accent bar */}
                      <div className={`absolute left-0 top-0 bottom-0 w-1 ${
                        record.type === 'preventiva' ? 'bg-blue-500' : 'bg-red-500'
                      }`} />

                      <div className="flex justify-between items-start mb-4">
                        <div className="space-y-1">
                          <h3 className="font-bold text-slate-900 text-xl tracking-tight">{record.machineId}</h3>
                          <div className="flex items-center gap-3">
                            <span className="text-xs font-medium text-slate-500 flex items-center gap-1.5 bg-slate-50 px-2 py-1 rounded-md">
                              <Calendar className="w-3.5 h-3.5" />
                              {new Date(record.date).toLocaleDateString('pt-BR')}
                            </span>
                            <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                              record.type === 'preventiva' 
                                ? 'bg-blue-50 text-blue-600 border border-blue-100' 
                                : 'bg-red-50 text-red-600 border border-red-100'
                            }`}>
                              {record.type}
                            </span>
                          </div>
                        </div>
                        <button 
                          onClick={() => {
                            if(confirm('Deseja excluir este registro?')) {
                              setRecords(records.filter(r => r.id !== record.id));
                            }
                          }}
                          className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                      
                      <div className="space-y-4">
                        {record.parts.length > 0 && (
                          <div className="bg-slate-50/50 p-3 rounded-xl border border-slate-100">
                            <div className="flex items-center gap-2 mb-2">
                              <Wrench className="w-3.5 h-3.5 text-slate-400" />
                              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Peças Trocadas</p>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {record.parts.map((p, idx) => (
                                <span key={idx} className="text-xs bg-white border border-slate-200 px-2.5 py-1.5 rounded-lg text-slate-700 shadow-sm font-medium">
                                  {p.component} <span className="text-slate-400 ml-1">×{p.quantity}</span>
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {record.observations && (
                          <div className="px-1">
                            <div className="flex items-center gap-2 mb-1.5">
                              <Layers className="w-3.5 h-3.5 text-slate-400" />
                              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Observações Técnicas</p>
                            </div>
                            <p className="text-sm text-slate-600 leading-relaxed italic border-l-2 border-slate-100 pl-3">
                              {record.observations}
                            </p>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {activeTab === 'settings' && (
          <div className="text-center py-20">
            <Settings className="w-16 h-16 text-slate-200 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-slate-900">Configurações</h2>
            <p className="text-slate-500">Em breve...</p>
          </div>
        )}

        {/* Visual Info Section (Only on Maintenance Tab) */}
        {activeTab === 'maintenance' && (
          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="relative h-32 rounded-xl overflow-hidden group cursor-pointer">
              <img 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBpmYceULPy8ag60g1E5tUOqHCJuNT44Z4HwY8-PhD81u0CYJopLOi3Nn0SH5AazOSojDWruVFfFJIegyL7NwDzKHzxpFkKJeip1nDZ38jCdoP3606ilIFYHDq7Eq1kRYRwdJO69ox0t327hwIsmcgU75SegbDh6AX3UipMkQVJh6ci2Su0_SucULsnNln3J_iZWLHJaBbDW65-namBLPLhRym5Mk0b_PQu_QM2R-hh-nC1vPexcNcF4jJUutWRqjs_BjFSuhjq8ds"
                alt="Hotend Care"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex flex-col justify-end p-4">
                <span className="text-white text-xs font-bold uppercase tracking-widest">Hotend Care</span>
              </div>
            </div>
            <div className="relative h-32 rounded-xl overflow-hidden group cursor-pointer">
              <img 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7fPGgNm8kcOzeD9cCl-XDQ_BESQ33AnCTWz2lDY_M4FuyAFtZIEML_CE7jtYuqLl_xzEfTWZisJsnZuo56zRe2Wmhvp1tq-w6kReRHicwlUOlsMdymCRh45WQ6Y_k7ftXUg_4tL8mzK4l-dtFINGDSq-Lg19hYvRvjXj5ekKlxmKEjUrbJVxENYfm-SVc7U1dteGg1vEiSql3rUcnYU4KOoSRK7IE4Sjyv7EnDpGbr78SZIAOIDX5YembBIJA-HHajFITKnNndYE"
                alt="Spare Parts"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex flex-col justify-end p-4">
                <span className="text-white text-xs font-bold uppercase tracking-widest">Spare Parts</span>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full z-50 bg-white border-t border-slate-200 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
        <div className="flex justify-around items-center h-16 px-2 w-full">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`flex flex-col items-center justify-center transition-all px-4 py-1 rounded-xl ${
              activeTab === 'dashboard' ? 'text-brand-orange bg-brand-orange-light' : 'text-slate-400 hover:text-brand-orange'
            }`}
          >
            <LayoutDashboard className="w-6 h-6" />
            <span className="text-[10px] font-bold tracking-wide uppercase mt-1">Dashboard</span>
          </button>
          <button 
            onClick={() => setActiveTab('maintenance')}
            className={`flex flex-col items-center justify-center transition-all px-4 py-1 rounded-xl ${
              activeTab === 'maintenance' ? 'text-brand-orange bg-brand-orange-light' : 'text-slate-400 hover:text-brand-orange'
            }`}
          >
            <Wrench className="w-6 h-6" />
            <span className="text-[10px] font-bold tracking-wide uppercase mt-1">Maintenance</span>
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={`flex flex-col items-center justify-center transition-all px-4 py-1 rounded-xl ${
              activeTab === 'settings' ? 'text-brand-orange bg-brand-orange-light' : 'text-slate-400 hover:text-brand-orange'
            }`}
          >
            <Settings className="w-6 h-6" />
            <span className="text-[10px] font-bold tracking-wide uppercase mt-1">Settings</span>
          </button>
        </div>
      </nav>
    </div>
  );
}

