import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
export const ProductDemo = ({title='LUXOR9', cta='DM LUXOR9'}) => { const frame=useCurrentFrame(); return <AbsoluteFill style={{background:'#050505',color:'white',justifyContent:'center',alignItems:'center'}}><h1>{title}</h1><p>{cta} {frame}</p></AbsoluteFill>; };
