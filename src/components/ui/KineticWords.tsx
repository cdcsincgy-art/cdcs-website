import { Fragment } from "react";

/** Render words on the server, preserving semantic heading text and spacing.
 * Motion is progressive enhancement; no duplicated accessible text. */
export function KineticWords({text}:{text:string}){
  const parts=text.split(/(\s+)/);
  let index=0;
  return <>{parts.map((part,i)=>/^\s+$/.test(part)||!part?part:<Fragment key={i}><span className="kinetic-word" style={{"--word-index":index++} as React.CSSProperties}>{part}</span></Fragment>)}</>;
}
