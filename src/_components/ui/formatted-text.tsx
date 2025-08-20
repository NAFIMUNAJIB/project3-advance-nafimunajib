'use client';

import React from 'react';
import { cleanHtmlTags } from '@/lib/utils';

interface FormattedTextProps {
  text: string;
  className?: string;
}

export function FormattedText({ text, className = '' }: FormattedTextProps) {
  if (!text) return null;

  const formattedText = cleanHtmlTags(text);

  const renderParagraphs = () => {
    return formattedText.split('\n').map((paragraph, index) => {
      if (!paragraph.trim()) return null;
      
      // Process bold and italic formatting
      const formatted = paragraph
        .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-primary">$1</strong>')
        .replace(/\*(.*?)\*/g, '<em class="italic text-primary/80">$1</em>');
      
      return (
        <p key={index} className="mb-3 last:mb-0 leading-relaxed">
          <span dangerouslySetInnerHTML={{ __html: formatted }} />
        </p>
      );
    }).filter(Boolean);
  };

  return (
    <div className={className}>
      {renderParagraphs()}
    </div>
  );
}
