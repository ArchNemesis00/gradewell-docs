import type {ReactNode} from 'react';
import CodeBlock from '@theme/CodeBlock';

type Props = {
  /** The full text of a file in `examples/`, imported with `!!raw-loader!`. */
  source: string;
  /** The part to show, marked in the file with `# region <name>` and `# endregion`. */
  region?: string;
  language: string;
  title?: string;
};

/** Shows code from a tested example file, so the docs and the tested code can't differ. */
export default function Snippet({source, region, language, title}: Props): ReactNode {
  const lines = source.replace(/\r\n/g, '\n').split('\n');
  let selected = lines;

  if (region) {
    const start = lines.findIndex((line) => line.trim() === `# region ${region}`);
    const length = lines.slice(start + 1).findIndex((line) => line.trim() === '# endregion');
    if (start === -1 || length === -1) {
      throw new Error(`Region "${region}" isn't in the example file.`);
    }
    selected = lines.slice(start + 1, start + 1 + length);
  }

  const code = selected.filter((line) => !/^\s*# (end)?region\b/.test(line)).join('\n').trim();
  return (
    <CodeBlock language={language} title={title}>
      {code}
    </CodeBlock>
  );
}
