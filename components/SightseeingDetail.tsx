import React, { useEffect, useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { ItineraryItem } from '../types';
import { X, MapPin, Clock, Ticket, TentTree, ExternalLink, Loader2 } from 'lucide-react';

interface SightseeingDetailProps {
  item: ItineraryItem;
  onClose: () => void;
}

interface SightseeingData {
  address: string;
  ticket_price: string;
  opening_hours: string;
  tips: string;
}

export const SightseeingDetail: React.FC<SightseeingDetailProps> = ({ item, onClose }) => {
  const [data, setData] = useState<SightseeingData | null>(null);
  const [sources, setSources] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const apiKey = process.env.API_KEY;
        if (!apiKey) {
            throw new Error("API Key not found");
        }

        const ai = new GoogleGenAI({ apiKey });
        
        // Clean up name
        const placeName = item.locationName || item.activity.replace('游玩：', '').replace('体验：', '').replace('逛', '').split('，')[0];
        
        const prompt = `请搜索关于景点 "${placeName}" (位于 ${item.locationName || '中国'} 附近) 的详细信息，特别是参考马蜂窝旅游网的内容。
        
        请返回严格的 JSON 格式数据，不要包含 Markdown 格式标记（如 \`\`\`json），包含以下字段：
        {
          "address": "景点详细地址",
          "ticket_price": "门票价格信息 (例如: 成人票80元/人)",
          "opening_hours": "开放时间 (例如: 08:00-17:30)",
          "tips": "基于马蜂窝攻略的游玩建议总结 (150字以内，包含最佳游玩时间、注意事项、特色看点)"
        }
        `;

        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: prompt,
          config: {
            tools: [{googleSearch: {}}],
            responseMimeType: "application/json"
          }
        });

        if (!isMounted) return;

        // Parse JSON
        const text = response.text || "{}";
        const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
        
        try {
            const parsedData = JSON.parse(jsonStr);
            setData(parsedData);
        } catch (e) {
            console.error("Failed to parse JSON", jsonStr);
            setError("无法解析数据");
        }

        // Extract sources
        const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
        if (groundingChunks) {
            setSources(groundingChunks);
        }

      } catch (err) {
        if (isMounted) {
            console.error(err);
            setError("获取数据失败，请检查网络");
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, [item]);

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center pointer-events-none">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm pointer-events-auto transition-opacity"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="bg-white w-full max-w-md h-[85vh] sm:h-auto sm:max-h-[85vh] sm:rounded-2xl rounded-t-3xl shadow-2xl flex flex-col pointer-events-auto transform transition-transform duration-300 ease-out overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-white sticky top-0 z-10">
            <div>
                <h3 className="text-lg font-bold text-gray-900 leading-tight pr-8">
                    {item.locationName || item.activity.replace('游玩：', '')}
                </h3>
                <span className="text-xs text-gray-500 flex items-center gap-1">
                    <TentTree size={12} /> 马蜂窝攻略精选
                </span>
            </div>
            <button 
                onClick={onClose}
                className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-500 transition-colors"
            >
                <X size={20} />
            </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
            
            {loading ? (
                <div className="flex flex-col items-center justify-center py-20 text-gray-400 space-y-4">
                    <Loader2 size={40} className="animate-spin text-emerald-500" />
                    <p className="text-sm">正在加载景点攻略...</p>
                </div>
            ) : error ? (
                <div className="text-center py-10 text-gray-500">
                    <p>{error}</p>
                    <button onClick={onClose} className="mt-4 text-emerald-500 font-medium">关闭</button>
                </div>
            ) : data ? (
                <>
                    {/* Basic Info */}
                    <div className="grid gap-3">
                        <div className="flex items-start gap-3 bg-gray-50 p-3 rounded-xl">
                            <MapPin size={18} className="mt-0.5 shrink-0 text-emerald-500" />
                            <div>
                                <span className="text-xs font-bold text-gray-400 uppercase block mb-0.5">地址</span>
                                <span className="text-sm text-gray-700 leading-snug">{data.address}</span>
                            </div>
                        </div>
                        
                        <div className="flex gap-3">
                            <div className="flex-1 flex items-start gap-2 bg-gray-50 p-3 rounded-xl">
                                <Ticket size={18} className="mt-0.5 shrink-0 text-emerald-500" />
                                <div>
                                    <span className="text-xs font-bold text-gray-400 uppercase block mb-0.5">门票</span>
                                    <span className="text-sm text-gray-700">{data.ticket_price}</span>
                                </div>
                            </div>
                            <div className="flex-1 flex items-start gap-2 bg-gray-50 p-3 rounded-xl">
                                <Clock size={18} className="mt-0.5 shrink-0 text-emerald-500" />
                                <div>
                                    <span className="text-xs font-bold text-gray-400 uppercase block mb-0.5">开放时间</span>
                                    <span className="text-sm text-gray-700">{data.opening_hours}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Tips */}
                    <div>
                        <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                            <TentTree size={18} className="text-emerald-500" />
                            游玩攻略
                        </h4>
                        <div className="text-sm text-gray-700 leading-relaxed bg-emerald-50/50 p-4 rounded-xl border border-emerald-50">
                            {data.tips}
                        </div>
                    </div>

                    {/* Sources / Grounding */}
                    {sources.length > 0 && (
                        <div className="pt-4 border-t border-gray-100">
                            <h5 className="text-xs font-semibold text-gray-400 uppercase mb-2">信息来源</h5>
                            <ul className="space-y-1">
                                {sources.map((chunk, idx) => {
                                    if (chunk.web?.uri) {
                                        return (
                                            <li key={idx} className="truncate">
                                                <a 
                                                    href={chunk.web.uri} 
                                                    target="_blank" 
                                                    rel="noreferrer"
                                                    className="text-xs text-emerald-600 hover:underline flex items-center gap-1"
                                                >
                                                    <ExternalLink size={10} />
                                                    {chunk.web.title || chunk.web.uri}
                                                </a>
                                            </li>
                                        );
                                    }
                                    return null;
                                })}
                            </ul>
                        </div>
                    )}
                </>
            ) : null}
        </div>

        {/* Footer actions */}
        <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-center">
            <button 
                className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl transition-colors shadow-emerald-200 shadow-lg"
                onClick={() => {
                   const query = encodeURIComponent(`${item.activity} ${item.locationName || ''} 马蜂窝 攻略`);
                   window.open(`https://www.google.com/search?q=${query}`, '_blank');
                }}
            >
                在浏览器中搜索更多
            </button>
        </div>

      </div>
    </div>
  );
};