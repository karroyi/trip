import React from 'react';
import { X, ClipboardList, Ticket, CalendarClock, AlertTriangle, Backpack } from 'lucide-react';

interface PreparationChecklistProps {
  onClose: () => void;
}

export const PreparationChecklist: React.FC<PreparationChecklistProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center pointer-events-none">
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm pointer-events-auto transition-opacity"
        onClick={onClose}
      />
      
      <div className="bg-white w-full max-w-md h-[90vh] sm:h-auto sm:max-h-[90vh] sm:rounded-2xl rounded-t-3xl shadow-2xl flex flex-col pointer-events-auto transform transition-transform duration-300 ease-out overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-white sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600">
                <ClipboardList size={20} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 leading-tight">出行准备清单</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-500 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6 bg-slate-50">
          
          {/* Section 1: Reservations (Critical) */}
          <div className="bg-white p-4 rounded-xl shadow-sm border border-orange-100">
            <h4 className="font-bold text-orange-700 mb-3 flex items-center gap-2">
                <CalendarClock size={18} />
                提前预约提醒 (重要)
            </h4>
            <ul className="space-y-3">
                <li className="flex gap-3 items-start text-sm">
                    <span className="bg-orange-100 text-orange-700 font-bold px-1.5 py-0.5 rounded text-xs shrink-0 mt-0.5">Day 1</span>
                    <div className="text-slate-700">
                        <span className="font-bold">锦江游船 (15:30班次)</span>
                        <p className="text-xs text-slate-500 mt-0.5">需提前1天在景区公众号预约。</p>
                    </div>
                </li>
                <li className="flex gap-3 items-start text-sm">
                    <span className="bg-orange-100 text-orange-700 font-bold px-1.5 py-0.5 rounded text-xs shrink-0 mt-0.5">Day 4</span>
                    <div className="text-slate-700">
                        <span className="font-bold">衡山环保车+索道票</span>
                        <p className="text-xs text-slate-500 mt-0.5">旺季排队人多，务必提前网上购票预约。</p>
                    </div>
                </li>
                 <li className="flex gap-3 items-start text-sm">
                    <span className="bg-orange-100 text-orange-700 font-bold px-1.5 py-0.5 rounded text-xs shrink-0 mt-0.5">Day 6</span>
                    <div className="text-slate-700">
                        <span className="font-bold">巧克力工厂DIY (10:30场次)</span>
                        <p className="text-xs text-slate-500 mt-0.5">需提前联系景区或购票时预约场次。</p>
                    </div>
                </li>
                <li className="flex gap-3 items-start text-sm">
                    <span className="bg-orange-100 text-orange-700 font-bold px-1.5 py-0.5 rounded text-xs shrink-0 mt-0.5">Day 7</span>
                    <div className="text-slate-700">
                        <span className="font-bold">万绿湖游船 (14:00班次)</span>
                        <p className="text-xs text-slate-500 mt-0.5">准点发船，建议提前预约并预留30分钟取票时间。</p>
                    </div>
                </li>
            </ul>
          </div>

          {/* Section 2: Tickets */}
          <div className="bg-white p-4 rounded-xl shadow-sm border border-blue-100">
            <h4 className="font-bold text-blue-700 mb-3 flex items-center gap-2">
                <Ticket size={18} />
                门票预算清单
            </h4>
            <div className="space-y-2 text-sm text-slate-700">
                <div className="flex justify-between border-b border-dashed border-slate-100 pb-1">
                    <span>⛰️ 丹霞山景区</span>
                    <span className="text-slate-400 text-xs">48h有效</span>
                </div>
                <div className="flex justify-between border-b border-dashed border-slate-100 pb-1">
                    <span>🎢 东江湖 (龙景峡谷+白廊)</span>
                </div>
                <div className="flex justify-between border-b border-dashed border-slate-100 pb-1">
                    <span>🙏 南岳大庙</span>
                </div>
                <div className="flex justify-between border-b border-dashed border-slate-100 pb-1">
                    <span>🚀 祝融探火体验馆</span>
                    <span className="text-slate-400 text-xs">120元/人</span>
                </div>
                 <div className="flex justify-between border-b border-dashed border-slate-100 pb-1">
                    <span>🚠 衡山环保车+索道</span>
                    <span className="text-slate-400 text-xs">110元/人</span>
                </div>
                <div className="flex justify-between border-b border-dashed border-slate-100 pb-1">
                    <span>🔦 宝晶宫溶洞</span>
                </div>
                 <div className="flex justify-between border-b border-dashed border-slate-100 pb-1">
                    <span>🍫 巧克力王国+DIY</span>
                    <span className="text-slate-400 text-xs">DIY约60元</span>
                </div>
                 <div className="flex justify-between">
                    <span>🏰 巴伐利亚庄园</span>
                </div>
            </div>
          </div>

          {/* Section 3: Packing */}
          <div className="bg-white p-4 rounded-xl shadow-sm border border-emerald-100">
            <h4 className="font-bold text-emerald-700 mb-3 flex items-center gap-2">
                <Backpack size={18} />
                行前物品检查
            </h4>
            <div className="grid grid-cols-2 gap-3">
                <div className="bg-emerald-50 p-2 rounded-lg">
                    <span className="text-xs font-bold text-emerald-800 block mb-1">🪪 证件类</span>
                    <p className="text-xs text-emerald-700 leading-snug">身份证、驾驶证、孩子户口本/身份证、酒店预订确认单</p>
                </div>
                <div className="bg-emerald-50 p-2 rounded-lg">
                    <span className="text-xs font-bold text-emerald-800 block mb-1">💊 药品类</span>
                    <p className="text-xs text-emerald-700 leading-snug">晕车贴(衡山必用)、肠胃药、创可贴、驱蚊水、个人常备药</p>
                </div>
                 <div className="bg-emerald-50 p-2 rounded-lg">
                    <span className="text-xs font-bold text-emerald-800 block mb-1">🧥 衣物类</span>
                    <p className="text-xs text-emerald-700 leading-snug">舒适运动鞋(爬山)、薄外套(溶洞/船上防风)、换洗衣物</p>
                </div>
                <div className="bg-emerald-50 p-2 rounded-lg">
                    <span className="text-xs font-bold text-emerald-800 block mb-1">🔋 电子/其他</span>
                    <p className="text-xs text-emerald-700 leading-snug">充电宝、车载充电器、儿童零食、保温杯、雨伞</p>
                </div>
            </div>
          </div>

          {/* Section 4: Notes */}
          <div className="bg-white p-4 rounded-xl shadow-sm border border-red-100">
            <h4 className="font-bold text-red-700 mb-3 flex items-center gap-2">
                <AlertTriangle size={18} />
                特别注意事项
            </h4>
            <ul className="list-disc list-outside ml-4 text-xs text-slate-600 space-y-1.5">
                <li><span className="font-bold text-slate-800">衡山晕车预警：</span>环保车上山弯道极多，务必提前30分钟给孩子贴晕车贴。</li>
                <li><span className="font-bold text-slate-800">安全驾驶：</span>Day 5 路程较长(350km)，建议每2小时进服务区休息，避免疲劳驾驶。</li>
                <li><span className="font-bold text-slate-800">溶洞安全：</span>宝晶宫地面湿滑，提醒孩子不要奔跑，穿防滑鞋。</li>
                <li><span className="font-bold text-slate-800">早起看雾：</span>东江湖雾漫小东江最佳时间为清晨，Day 2若想看需早起。</li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
};