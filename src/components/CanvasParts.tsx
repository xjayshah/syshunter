import { memo } from 'react';
import { BaseEdge, EdgeLabelRenderer, getSmoothStepPath, Handle, NodeResizer, Position, type EdgeProps, type NodeProps } from '@xyflow/react';
import { componentTone, components, databaseInfoForTech, icons, legacyDatabaseIds, type ComponentDef } from '../registry/components';
import { useStore } from '../store';
import type { DiagramNode, DiagramEdge } from '../model';
export function Icon({path=icons.box,size=16}:{path?:string;size?:number}){return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path}/></svg>}
export function ComponentIcon({def,size=20}:{def?:ComponentDef;size?:number}){return <span className={`component-icon tone-${def?.tone??componentTone(def)}`}><Icon path={def?.icon} size={size}/></span>}
export const ComponentNode=memo(function ComponentNode({data,selected}:NodeProps<DiagramNode>){const custom=useStore(s=>s.doc.customComponents);const def=[...components,...custom].find(c=>c.id===data.componentId);const annotation=data.componentId==='sticky';const region=data.componentId==='region';return <div className={`diagram-node ${annotation?'sticky-node':''} ${region?'region-node':''} ${data.componentId==='text'?'text-node':''} ${selected?'selected':''} ${data.failed?'failed':''}`} title={((data.componentId==='database'||legacyDatabaseIds.has(data.componentId))&&data.tech?databaseInfoForTech(data.tech)?.summary:undefined)??def?.info.summary}>
{region&&<NodeResizer isVisible={selected} minWidth={220} minHeight={120} onResizeStart={()=>useStore.getState().checkpoint()} lineClassName="resize-line" handleClassName="resize-handle"/>}
{!annotation&&!region&&data.componentId!=='text'&&<ComponentIcon def={def} size={21}/>}
<div className="node-copy"><div className="node-label">{data.label}</div>{!annotation&&!region&&(data.tech||data.replicas>1)&&<div className="node-meta">{[data.tech,data.replicas>1?`×${data.replicas}`:''].filter(Boolean).join(' · ')}</div>}</div>
{data.failed&&<span className="down-tag">down</span>}
{!annotation&&!region&&<>{[Position.Top,Position.Right,Position.Bottom,Position.Left].map(p=><Handle key={p} id={p} type="source" position={p}/>)}</>}
</div>});
export const FlowEdge=memo(function FlowEdge(props:EdgeProps<DiagramEdge>){const [path,x,y]=getSmoothStepPath(props);const data=props.data;const dash=data?.kind==='async'?'6 4':data?.kind==='replication'?'2 3':undefined;return <><BaseEdge path={path} markerEnd={props.markerEnd} markerStart={data?.kind==='bidirectional'?props.markerEnd:undefined} style={{...props.style,strokeDasharray:dash}}/><EdgeLabelRenderer>{(data?.label||data?.kind==='replication')&&<div className="edge-label" style={{transform:`translate(-50%, -50%) translate(${x}px,${y}px)`}}>{data?.step?`${data.step} `:''}{data?.label||'replication'}{data?.kind==='replication'&&data.label?' · replication':''}</div>}</EdgeLabelRenderer></>});
