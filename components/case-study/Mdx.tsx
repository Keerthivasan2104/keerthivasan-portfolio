import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import {
  BeforeAfter,
  Callout,
  Draft,
  Figure,
  Outcome,
  Steps,
  TwoCol,
} from "@/components/case-study/blocks";

const components = {
  Figure,
  Callout,
  BeforeAfter,
  Outcome,
  Steps,
  TwoCol,
  Draft,
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2 {...props} />
  ),
};

export function Mdx({ source }: { source: string }) {
  return (
    <div className="prose-case">
      <MDXRemote
        source={source}
        components={components}
        options={{
          blockJS: false,
          mdxOptions: { remarkPlugins: [remarkGfm] },
        }}
      />
    </div>
  );
}
