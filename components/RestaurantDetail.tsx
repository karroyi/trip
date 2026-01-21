import React, { useEffect, useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { ItineraryItem } from '../types';
import { X, MapPin, Star, Utensils, ExternalLink, Loader2 } from 'lucide-react';

interface RestaurantDetailProps {
  item: ItineraryItem;
  onClose: () => void;
}

interface RestaurantData {
  address: string;
  rating: string;
  dishes: string[];
  review_summary: string;
}

export const RestaurantDetail: React.FC<RestaurantDetailProps> = ({ item, onClose }) => {
  const [data, setData] = useState<RestaurantData | null>(null);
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
        
        // Clean up activity name to get restaurant name
        const restaurantName = item.activity.replace('午餐：', '').replace('晚餐：', '').replace('吃', '').split('，')[0];
        
        const prompt = `请搜索关于餐厅 "${restaurantName}" (位于 ${item.locationName || '中国'} 附近) 的详细信息，特别是参考大众点评网的内容。
        
        请返回严格的 JSON 格式数据，不要包含 Markdown 格式标记（如 \`\`\`json），包含以下字段：
        {
          "address": "餐厅详细地址",
          "rating": "评分 (例如 4.5/5.0)",
          "dishes": ["推荐菜1", "推荐菜2", "推荐菜3", "推荐菜4", "推荐菜5"],
          "review_summary": "基于网友评价的简短总结 (100字以内，包含口味、服务、环境等方面)"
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
        // Remove markdown code blocks if present (just in case model disobeys)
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
                    {item.activity.replace('午餐：', '').replace('晚餐：', '')}
                </h3>
                <span className="text-xs text-gray-500 flex items-center gap-1">
                    <Utensils size={12} /> 大众点评精选信息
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
                    <Loader2 size={40} className="animate-spin text-blue-500" />
                    <p className="text-sm">正在搜索全网美食评价...</p>
                </div>
            ) : error ? (
                <div className="text-center py-10 text-gray-500">
                    <p>{error}</p>
                    <button onClick={onClose} className="mt-4 text-blue-500 font-medium">关闭</button>
                </div>
            ) : data ? (
                <>
                    {/* Rating & Address */}
                    <div className="space-y-3">
                        <div className="flex items-center gap-2">
                            <div className="bg-orange-100 text-orange-600 px-3 py-1 rounded-lg font-bold flex items-center gap-1">
                                <Star size={16} fill="currentColor" />
                                {data.rating}
                            </div>
                            <span className="text-sm text-gray-500">综合推荐指数</span>
                        </div>
                        <div className="flex items-start gap-2 text-gray-600 bg-gray-50 p-3 rounded-xl">
                            <MapPin size={18} className="mt-0.5 shrink-0 text-blue-500" />
                            <span className="text-sm leading-relaxed">{data.address}</span>
                        </div>
                    </div>

                    {/* Recommended Dishes */}
                    <div>
                        <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                            <Utensils size={18} className="text-orange-500" />
                            网友推荐菜
                        </h4>
                        <div className="flex flex-wrap gap-2">
                            {data.dishes?.map((dish, idx) => (
                                <span 
                                    key={idx} 
                                    className="px-3 py-1 bg-orange-50 text-orange-700 text-sm rounded-full border border-orange-100"
                                >
                                    {dish}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Review Summary */}
                    <div>
                        <h4 className="font-bold text-gray-800 mb-3">评价摘要</h4>
                        <div className="text-sm text-gray-600 leading-relaxed bg-blue-50/50 p-4 rounded-xl border border-blue-50">
                            {data.review_summary}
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

        {/* Footer actions (optional) */}
        <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-center">
            <button 
                className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl transition-colors shadow-orange-200 shadow-lg"
                onClick={() => {
                   // Open generic search if data is missing or user wants more
                   const query = encodeURIComponent(`${item.activity} ${item.locationName || ''} 大众点评`);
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