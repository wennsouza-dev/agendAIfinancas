import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend } from 'recharts';
import { Calendar } from 'lucide-react';

const categoryData = [
  { name: 'Moradia', value: 1500, color: '#3b82f6' },
  { name: 'Alimentação', value: 850, color: '#ef4444' },
  { name: 'Transporte', value: 400, color: '#10b981' },
  { name: 'Lazer', value: 300, color: '#f59e0b' },
  { name: 'Saúde', value: 200, color: '#8b5cf6' },
];

const monthlyComparison = [
  { name: 'Jan', entrada: 4000, saida: 2400 },
  { name: 'Fev', entrada: 3000, saida: 1398 },
  { name: 'Mar', entrada: 2000, saida: 5800 }, // High expense
  { name: 'Abr', entrada: 2780, saida: 3908 },
  { name: 'Mai', entrada: 1890, saida: 1800 },
  { name: 'Jun', entrada: 2390, saida: 2000 },
];

const Relatorios: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between">
        <div>
           <h2 className="text-lg font-bold text-gray-900">Relatórios Financeiros</h2>
           <p className="text-sm text-gray-500">Análise detalhada dos seus gastos e ganhos.</p>
        </div>
        <div className="mt-3 sm:mt-0">
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50">
                <Calendar className="h-4 w-4 mr-2" />
                Outubro 2023
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Despesas por Categoria */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Despesas por Categoria</h3>
          <div className="h-72 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip />
                <Legend layout="vertical" verticalAlign="middle" align="right" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Comparativo Mensal */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Entradas vs Saídas</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={monthlyComparison}
                margin={{
                  top: 5,
                  right: 30,
                  left: 20,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <RechartsTooltip cursor={{fill: 'transparent'}} />
                <Legend />
                <Bar dataKey="entrada" name="Entradas" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="saida" name="Saídas" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Summary Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Resumo Anual</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="text-sm text-gray-500">Total Receitas</p>
                  <p className="text-xl font-bold text-green-600 mt-1">R$ 16.060,00</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="text-sm text-gray-500">Total Despesas</p>
                  <p className="text-xl font-bold text-red-600 mt-1">R$ 17.306,00</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="text-sm text-gray-500">Saldo Final</p>
                  <p className="text-xl font-bold text-red-500 mt-1">- R$ 1.246,00</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="text-sm text-gray-500">Economia %</p>
                  <p className="text-xl font-bold text-gray-800 mt-1">-7.8%</p>
              </div>
          </div>
      </div>
    </div>
  );
};

export default Relatorios;