import { Fragment } from 'react';
import useTypewriter from '../../../hooks/useTypewriter';

const indentClasses = ['', 'indent', 'indent2', 'indent3', 'indent4'];

// Each token is [text, colorClass?]. Typing reveals them left to right.
const codeLines = [
  { indent: 0, tokens: [['import', 'purple'], [' '], ['SwiftUI', 'blue']] },
  { indent: 0, tokens: [] },
  {
    indent: 0,
    tokens: [['struct', 'purple'], [' '], ['DeveloperView', 'yellow'], [': '], ['View', 'blue'], [' {']],
  },
  { indent: 1, tokens: [['var', 'purple'], [' body: '], ['some', 'blue'], [' View {']] },
  { indent: 2, tokens: [['VStack', 'blue'], ['(spacing: '], ['16', 'orange'], [') {']] },
  { indent: 3, tokens: [['Text('], ['"Hi, I\'m Hariharan."', 'green'], [')']] },
  { indent: 4, tokens: [['.font(.largeTitle)']] },
  { indent: 3, tokens: [['Text('], ['"3+ year iOS experience"', 'green'], [')']] },
  { indent: 4, tokens: [['.font(.title)']] },
  { indent: 2, tokens: [['}']] },
  { indent: 1, tokens: [['}']] },
  { indent: 0, tokens: [['}']] },
];

// One keystroke per character, plus one for each line break.
const lineLengths = codeLines.map((line) => line.tokens.reduce((sum, [text]) => sum + text.length, 0));
const lineStarts = [];
let totalSteps = 0;
lineLengths.forEach((length) => {
  lineStarts.push(totalSteps);
  totalSteps += length + 1;
});
totalSteps -= 1; // no line break after the last line

// Keystroke counts at which the next key press is a line break (gets a longer pause).
const lineBreakSteps = new Set(lineStarts.map((start, index) => start + lineLengths[index]));

const getDelay = (count) => (lineBreakSteps.has(count) ? 280 : 45 + Math.random() * 55);

function renderTokens(tokens, typedChars) {
  let remaining = typedChars;
  const nodes = [];

  tokens.forEach(([text, color], index) => {
    if (remaining <= 0) return;
    const visible = text.slice(0, remaining);
    remaining -= visible.length;
    nodes.push(
      color ? (
        <b className={color} key={index}>
          {visible}
        </b>
      ) : (
        <Fragment key={index}>{visible}</Fragment>
      ),
    );
  });

  return nodes;
}

export default function CodeWindow() {
  const count = useTypewriter(totalSteps, getDelay);

  return (
    <div className="window edge-glow">
      <div className="window-bar">
        <div className="traffic">
          <i />
          <i />
          <i />
        </div>
        <span>ContentView.swift</span>
        <span className="window-language">SWIFT</span>
      </div>

      <div className="code-area" aria-hidden="true">
        {codeLines.map((line, index) => {
          const start = lineStarts[index];
          const nextStart = lineStarts[index + 1];
          const reached = count >= start;
          const typedChars = Math.min(Math.max(count - start, 0), lineLengths[index]);
          const isCurrent = reached && (nextStart === undefined || count < nextStart);

          return (
            <div className="code-line" key={index}>
              <em style={{ visibility: reached ? 'visible' : 'hidden' }}>{index + 1}</em>
              <span className={indentClasses[line.indent] || undefined}>
                {renderTokens(line.tokens, typedChars)}
                {isCurrent && <span className="caret" />}
              </span>
            </div>
          );
        })}
      </div>

      <div className="window-footer">
        <span>
          <i className="tiny-green" /> Ready to build
        </span>
        <span>Swift 6 · SwiftUI</span>
      </div>
    </div>
  );
}
