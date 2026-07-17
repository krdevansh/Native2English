'use client';

interface ClickableTextProps {
  text: string;
  className?: string;
}

export default function ClickableText({ text, className = '' }: ClickableTextProps) {
  return <span className={className}>{text}</span>;
}
