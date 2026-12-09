import { Fragment } from 'react';

interface HighlightTextProps {
  text: string;
}

/**
 * 데이터 파일(src/data/*.ts)에서 ==강조할 문구== 형식으로 감싼 텍스트에
 * 은은한 네이비(#131D3D) 형광펜 밑줄 효과를 적용합니다.
 */
export default function HighlightText({ text }: HighlightTextProps) {
  const parts = text.split(/(==.+?==)/g);

  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('==') && part.endsWith('==')) {
          return (
            <strong
              key={idx}
              className="font-semibold text-neutral-950"
            >
              {part.slice(2, -2)}
            </strong>
          );
        }
        return <Fragment key={idx}>{part}</Fragment>;
      })}
    </>
  );
}
