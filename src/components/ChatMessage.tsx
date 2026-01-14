'use client';

import { ChatMessage as ChatMessageType } from '@/lib/ai-agent';
import { PhoneCard } from './PhoneCard';
import { ComparisonView } from './ComparisonView';
import { User, Bot } from 'lucide-react';

interface ChatMessageProps {
  message: ChatMessageType;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';
  
  return (
    <div className={`flex gap-3 p-4 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div className="flex-shrink-0">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
        </div>
      )}
      
      <div className={`max-w-[80%] ${isUser ? 'order-first' : ''}`}>
        <div className={`rounded-lg p-4 ${
          isUser 
            ? 'bg-blue-500 text-white ml-auto' 
            : 'bg-gray-100 text-gray-900'
        }`}>
          <div className="whitespace-pre-wrap">{message.content}</div>
        </div>
        
        {/* Phone Recommendations */}
        {message.phoneRecommendations && message.phoneRecommendations.length > 0 && (
          <div className="mt-4 space-y-3">
            <h4 className="font-semibold text-gray-700">Recommended Phones:</h4>
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {message.phoneRecommendations.map((phone) => (
                <PhoneCard key={phone.id} phone={phone} />
              ))}
            </div>
          </div>
        )}
        
        {/* Comparison View */}
        {message.comparisonData && message.comparisonData.length > 0 && (
          <div className="mt-4">
            <ComparisonView phones={message.comparisonData} />
          </div>
        )}
        
        <div className="text-xs text-gray-500 mt-2">
          {new Date(message.timestamp).toLocaleTimeString()}
        </div>
      </div>
      
      {isUser && (
        <div className="flex-shrink-0">
          <div className="w-8 h-8 bg-gray-500 rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-white" />
          </div>
        </div>
      )}
    </div>
  );
}
