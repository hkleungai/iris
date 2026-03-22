// example.ts
import type {CSSProperties} from "react";

export const foo = (props: CSSProperties): CSSProperties["cursor"] => props.cursor;

export function bar(props: CSSProperties): CSSProperties["cursor"] {
  return props.cursor;
}
