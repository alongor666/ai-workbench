'use client';

import { useState } from 'react';
import { initialPrompts, PromptTemplate } from '@/data/prompts';
import { Copy, Terminal, Settings2, Sparkles, CheckCheck, Search } from 'lucide-react';

export default function PlaygroundPage() {
  const [selectedPrompt, setSelectedPrompt] = useState<PromptTemplate>(initialPrompts[0]);
  const [variableValues, setVariableValues] = useState<Record<string, string>>({});
  const [isCopied, setIsCopied] = useState(false);

  // 处理变量输入变化
  const handleVariableChange = (key: string, value: string) => {
    setVariableValues(prev => ({ ...prev, [key]: value }));
  };

  // 生成最终的 Prompt 文本
  const generateFinalPrompt = () => {
    let result = selectedPrompt.content;
    selectedPrompt.variables.forEach(v => {
      const val = variableValues[v.key] || `[${v.label}]`;
      result = result.replaceAll(`{{${v.key}}}`, val);
    });
    return result;
  };

  const finalPrompt = generateFinalPrompt();

  const handleCopy = () => {
    navigator.clipboard.writeText(finalPrompt);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden bg-zinc-50 dark:bg-black">
      {/* 左侧：模板列表 */}
      <div className="w-80 border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex flex-col">
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800">
          <h2 className="font-bold text-zinc-800 dark:text-zinc-100 flex items-center gap-2 mb-3">
            <Terminal className="w-4 h-4 text-blue-600" />
            模板库
          </h2>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-zinc-400" />
            <input 
              type="text" 
              placeholder="搜索模板..." 
              className="w-full pl-9 pr-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-zinc-800 dark:text-zinc-200"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
          {initialPrompts.map(prompt => (
            <button
              key={prompt.id}
              onClick={() => {
                setSelectedPrompt(prompt);
                setVariableValues({}); 
                setIsCopied(false);
              }}
              className={`w-full text-left p-3 rounded-xl transition-all border ${
                selectedPrompt.id === prompt.id 
                  ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 shadow-sm' 
                  : 'bg-transparent border-transparent hover:bg-zinc-50 dark:hover:bg-zinc-800/50 hover:border-zinc-200 dark:hover:border-zinc-700'
              }`}
            >
              <div className="flex justify-between items-start mb-1">
                <span className={`font-semibold text-sm ${selectedPrompt.id === prompt.id ? 'text-blue-700 dark:text-blue-400' : 'text-zinc-700 dark:text-zinc-300'}`}>
                  {prompt.title}
                </span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded border ${
                  prompt.category === 'Coding' ? 'bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 border-purple-100 dark:border-purple-800' :
                  prompt.category === 'Debug' ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border-red-100 dark:border-red-800' :
                  'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-800'
                }`}>
                  {prompt.category}
                </span>
              </div>
              <p className="text-xs text-zinc-500 line-clamp-2">{prompt.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* 中间：配置与预览区 */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        
        {/* 中间左侧：变量配置 */}
        <div className="flex-1 p-6 overflow-y-auto border-r border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950">
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <Settings2 className="w-5 h-5 text-zinc-400" />
              <h3 className="font-bold text-zinc-800 dark:text-zinc-100">参数配置</h3>
            </div>
            <p className="text-sm text-zinc-500">定制您的 Prompt 变量</p>
          </div>

          <div className="space-y-6">
            {selectedPrompt.variables.map(v => (
              <div key={v.key}>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2">
                  {v.label}
                </label>
                {v.key === 'code' || v.key === 'context' ? (
                  <textarea
                    rows={8}
                    className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-sm font-mono bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 resize-none shadow-sm"
                    placeholder={v.placeholder}
                    value={variableValues[v.key] || ''}
                    onChange={(e) => handleVariableChange(v.key, e.target.value)}
                  />
                ) : (
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-sm bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 shadow-sm"
                    placeholder={v.placeholder}
                    value={variableValues[v.key] || ''}
                    onChange={(e) => handleVariableChange(v.key, e.target.value)}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 中间右侧：实时预览 */}
        <div className="flex-1 bg-zinc-900 dark:bg-black flex flex-col border-l border-zinc-800">
          <div className="p-4 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/50 backdrop-blur">
            <div className="flex items-center gap-2 text-zinc-400">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span className="text-sm font-medium">Preview</span>
            </div>
            <button
              onClick={handleCopy}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                isCopied 
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' 
                  : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20'
              }`}
            >
              {isCopied ? <CheckCheck className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {isCopied ? '已复制' : 'Copy'}
            </button>
          </div>
          <div className="flex-1 p-6 overflow-y-auto custom-scrollbar">
            <pre className="font-mono text-sm text-zinc-300 whitespace-pre-wrap leading-relaxed">
              {finalPrompt}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}