import { ExternalLink } from "@/components/links";
import type { CodeFile } from "@/data/portfolio";
import { tokenizePython, type PythonTokenKind } from "@/lib/python-tokens";

const tokenColours: Record<PythonTokenKind, string | undefined> = {
  keyword: "text-code-keyword",
  comment: "text-code-comment",
  text: undefined,
};

interface CodeTileProps {
  file: CodeFile;
  /** The preview pane: a small drawing of what the code does, and a caption. */
  children: React.ReactNode;
}

/** A VS Code window in split view: the code on the left, its meaning on the right. */
export function CodeTile({ file, children }: CodeTileProps) {
  return (
    <div>
      <div className="overflow-hidden rounded-panel bg-graphite text-concrete">
        <div className="grid lg:grid-cols-[minmax(0,1fr)_16.5rem]">
          <div className="flex min-w-0 flex-col">
            <TabBar>
              <span className="font-mono text-[13px]">{file.name}</span>
            </TabBar>
            <pre
              tabIndex={0}
              role="region"
              aria-label={`Code from ${file.name}`}
              className="code-text focus-code grow overflow-x-auto py-5 focus-visible:-outline-offset-2"
            >
              <code className="block w-max min-w-full">
                {file.lines.map((line) => (
                  <span
                    key={line.number}
                    className={`block pr-5 ${line.folded ? "bg-code-tabbar" : ""}`}
                  >
                    <span
                      aria-hidden="true"
                      className="mr-4 inline-block w-8 text-right text-code-gutter select-none"
                    >
                      {line.number}
                    </span>
                    {tokenizePython(line.text).map((token, index) => (
                      <span key={index} className={tokenColours[token.kind]}>
                        {token.text}
                      </span>
                    ))}
                    {line.folded ? (
                      <span
                        role="img"
                        aria-label={line.folded}
                        className="text-code-comment select-none"
                      >
                        {" ⋯"}
                      </span>
                    ) : null}
                    {"\n"}
                  </span>
                ))}
              </code>
            </pre>
          </div>

          <div className="flex flex-col border-code-tabbar lg:border-l">
            <TabBar>
              <span className="text-[14px]">Preview</span>
            </TabBar>
            <div className="flex grow flex-col items-start gap-4 p-6 text-[14px] leading-5">
              {children}
            </div>
          </div>
        </div>

        <div className="flex justify-between gap-4 bg-orange px-4 py-1 text-[13px] leading-5">
          <span>{file.location}</span>
          <span>{file.language}</span>
        </div>
      </div>
      <p className="mt-3 text-[15px]">
        <ExternalLink href={file.href}>View file on GitHub</ExternalLink>
      </p>
    </div>
  );
}

function TabBar({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-10 bg-code-tabbar">
      <div className="flex items-center bg-graphite px-4">{children}</div>
    </div>
  );
}
