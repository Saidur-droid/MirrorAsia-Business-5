import legacy from "./legacy.mjs";
import assets from "./homepage-assets.mjs";
import {createHomepageWrapper} from "./homepage-router.mjs";
import {handleStudio} from "./studio.mjs";
import {handleAiAnalysis} from "./ai-analysis.mjs";
const current=createHomepageWrapper(legacy,assets);
export default {async fetch(request,env,ctx){const p=new URL(request.url).pathname;if(p==="/api/analyze")return handleAiAnalysis(request,env);if(p==="/studio"||p==="/studio/"||p==="/api/simulate"||p==="/assets/entry.js"||p==="/assets/app.css")return handleStudio(request);return current.fetch(request,env,ctx);}};