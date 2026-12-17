import Markdown from "react-markdown";
export default function Rich({ value }: { value: string }) {
  const heads = Array.from(value.matchAll(/^## (.+)$/gm), (m) => m[1]);
  return (
    <article>
      {heads.length > 1 && (
        <details>
          <summary>Mục lục</summary>
          {heads.map((t, i) => (
            <a className="block" key={i} href={"#m" + i}>
              {t}
            </a>
          ))}
        </details>
      )}
      <Markdown
        components={{
          h2: ({ children }) => (
            <h2 id={"m" + heads.indexOf(String(children))}>{children}</h2>
          ),
        }}
      >
        {value}
      </Markdown>
    </article>
  );
}
