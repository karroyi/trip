import React, { useEffect, useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { ItineraryItem } from '../types';
import { X, MapPin, BedDouble, Star, Footprints, ExternalLink, Loader2 } from 'lucide-react';

interface HotelDetailProps {
  item: ItineraryItem;
  onClose: () => void;
}

interface Hotel {
  name: string;
  rating: string;
  price_range: string;
  reason: string;
  tags: string[];
}

interface HotelData {
  location_summary: string;
  hotels: Hotel[];
}

export const HotelDetail: React.FC<HotelDetailProps> = ({ item, onClose }) => {
  const [data, setData] = useState<HotelData | null>(null);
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
        
        const locationName = item.locationName || item.activity;
        const note = item.note || "";
        
        // Specific prompt to satisfy user constraints
        const prompt = `
        我正在计划一次亲子自驾游，行程安排中有以下住宿节点：
        地点/活动：${locationName}
        原始备注：${note}

        请推荐 3 家适合家庭入住的酒店或高品质民宿。
        
        **严格筛选要求**：
        1. **位置便利**：不要偏僻，位于市区或景区核心服务区。
        2. **周边环境**：周边必须热闹，适合晚饭后散步闲逛（如靠近步行街、夜市、江边步道、古镇街道等）。
        3. **交通**：距离当天的主要景点不要太远。
        
        请返回 JSON 格式数据：
        {
          "location_summary": "一句话描述推荐的住宿区域优势（如：建议住在滨江路一带，晚上风景好且热闹）",
          "hotels": [
            {
              "name": "酒店名称",
              "rating": "评分 (如 4.8分)",
              "price_range": "参考价格 (如 300-500元)",
              "reason": "推荐理由（重点说明为什么适合散步、周边有什么、离景区多远）",
              "tags": ["临近江边", "有亲子房", "停车免费"]
            }
          ]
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

        const text = response.text || "{}";
        const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
        
        try {
            const parsedData = JSON.parse(jsonStr);
            setData(parsedData);
        } catch (e) {
            console.error("Failed to parse JSON", jsonStr);
            setError("无法解析推荐数据");
        }

        const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
        if (groundingChunks) {
            setSources(groundingChunks);
        }

      } catch (err) {
        if (isMounted) {
            console.error(err);
            setError("获取推荐失败，请检查网络");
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
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm pointer-events-auto transition-opacity"
        onClick={onClose}
      />

      <div className="bg-white w-full max-w-md h-[90vh] sm:h-auto sm:max-h-[90vh] sm:rounded-2xl rounded-t-3xl shadow-2xl flex flex-col pointer-events-auto transform transition-transform duration-300 ease-out overflow-hidden">
        
        <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-white sticky top-0 z-10">
            <div>
                <h3 className="text-lg font-bold text-gray-900 leading-tight pr-8">
                    住宿推荐
                </h3>
                <span className="text-xs text-indigo-500 flex items-center gap-1 font-medium">
                    <BedDouble size={14} /> 严选热闹商圈 · 适合夜游
                </span>
            </div>
            <button 
                onClick={onClose}
                className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-500 transition-colors"
            >
                <X size={20} />
            </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6 bg-slate-50">
            
            {loading ? (
                <div className="flex flex-col items-center justify-center py-20 text-gray-400 space-y-4">
                    <Loader2 size={40} className="animate-spin text-indigo-500" />
                    <p className="text-sm">正在寻找最佳落脚点...</p>
                </div>
            ) : error ? (
                <div className="text-center py-10 text-gray-500">
                    <p>{error}</p>
                    <button onClick={onClose} className="mt-4 text-indigo-500 font-medium">关闭</button>
                </div>
            ) : data ? (
                <>
                    {/* Location Insight */}
                    <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-xl flex gap-3">
                        <Footprints className="text-indigo-600 shrink-0 mt-1" size={20} />
                        <div>
                            <h4 className="text-indigo-900 font-bold text-sm mb-1">区域建议</h4>
                            <p className="text-indigo-800 text-sm leading-relaxed opacity-90">{data.location_summary}</p>
                        </div>
                    </div>

                    {/* Hotel List */}
                    <div className="space-y-4">
                        {data.hotels?.map((hotel, idx) => (
                            <div key={idx} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                                <div className="flex justify-between items-start mb-2">
                                    <h4 className="font-bold text-lg text-slate-800 leading-tight">{hotel.name}</h4>
                                    <span className="bg-orange-100 text-orange-700 text-xs font-bold px-2 py-1 rounded flex items-center gap-1 shrink-0">
                                        <Star size={10} fill="currentColor" /> {hotel.rating}
                                    </span>
                                </div>
                                
                                <div className="text-sm font-semibold text-slate-500 mb-3">
                                    {hotel.price_range}
                                </div>

                                <div className="flex flex-wrap gap-1.5 mb-3">
                                    {hotel.tags?.map((tag, tIdx) => (
                                        <span key={tIdx} className="text-[10px] uppercase tracking-wide bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <p className="text-sm text-slate-600 leading-relaxed mb-4 bg-slate-50 p-2.5 rounded-lg">
                                    <span className="font-bold text-slate-700">推荐理由：</span>
                                    {hotel.reason}
                                </p>

                                <button 
                                    className="w-full py-2 border border-indigo-200 text-indigo-600 rounded-lg text-sm font-medium hover:bg-indigo-50 transition-colors flex items-center justify-center gap-1"
                                    onClick={() => {
                                        const query = encodeURIComponent(`${hotel.name} ${item.locationName || ''} 预订`);
                                        window.open(`https://www.google.com/search?q=${query}`, '_blank');
                                    }}
                                >
                                    查看房价 <ExternalLink size={14} />
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* Sources */}
                    {sources.length > 0 && (
                        <div className="pt-2">
                            <h5 className="text-xs font-semibold text-slate-400 uppercase mb-2 px-1">参考信息</h5>
                            <ul className="space-y-1 px-1">
                                {sources.map((chunk, idx) => {
                                    if (chunk.web?.uri) {
                                        return (
                                            <li key={idx} className="truncate">
                                                <a 
                                                    href={chunk.web.uri} 
                                                    target="_blank" 
                                                    rel="noreferrer"
                                                    className="text-xs text-blue-500 hover:underline flex items-center gap-1"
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
      </div>
    </div>
  );
};