// Produce a self-contained, local-only rehearsal copy of the candidate.
import {build} from "esbuild";
import {readFile,writeFile} from "node:fs/promises";
const result=await build({stdin:{contents:`
import {createRoot} from "react-dom/client";
import Studio from "./src/app/page.tsx";
import {runSimulation} from "./src/lib/engine.ts";
import {parseScenario} from "./src/lib/schema.ts";
window.fetch=async(path,options)=>{
  if(path!=="/api/simulate")return Response.json({error:"External services are offline"},{status:503});
  try{return Response.json(runSimulation(parseScenario(JSON.parse(options.body))));}
  catch{return Response.json({error:"Check your scenario inputs."},{status:400});}
};
createRoot(document.querySelector("#root")).render(<Studio/>);
`,loader:"tsx",resolveDir:process.cwd()},bundle:true,jsx:"automatic",format:"iife",minify:true,write:false,define:{"process.env.NODE_ENV":'"production"'}});
const code=result.outputFiles[0].text.replaceAll(/<\/script/gi,"<\\/script");
const css=await readFile("src/app/globals.css","utf8");
await writeFile(process.argv[2]||"MirrorAsia-Review.html",`<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data:; connect-src 'none'; base-uri 'none'">
<title>MirrorAsia | Offline review</title>
<style>${css}
.ai-action{display:none!important}.review-note{font-size:13px;font-weight:600;text-align:center;color:#fff;background:#433479;padding:11px 16px;line-height:1.5}
</style></head><body><div class="review-note">Offline candidate · Local simulation only · Cloud AI disabled · No inputs leave this file</div><div id="root"></div><script>${code}</script></body></html>`);
