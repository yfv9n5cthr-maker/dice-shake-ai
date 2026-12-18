import test from "node:test";import assert from "node:assert/strict";import{readOutcomeStore,recordOutcome,summarizeOutcomes,analyzeMotionFrames}from"./dice-intelligence.mjs";
test("bounded validated outcome history",()=>{let a=[];for(let i=0;i<510;i++)a=recordOutcome(a,{face:i%6+1,timestamp:new Date(1760000000000+i*1000).toISOString()});assert.equal(a.length,500);assert.throws(()=>recordOutcome(a,{face:8}),/face/);});
test("empirical frequencies are descriptive and include uncertainty",()=>{const r=summarizeOutcomes([{face:1,timestamp:"2026-01-01T00:00:00Z",method:"actual-observation"},{face:1,timestamp:"2026-01-01T00:00:01Z",method:"actual-observation"},{face:6,timestamp:"2026-01-01T00:00:02Z",method:"actual-observation"}]);assert.equal(r.total,3);assert.equal(r.counts[0],2);assert.equal(r.descriptiveOnly,true);assert.equal(r.methods.actualObservation,3);assert.ok(r.faces[0].wilsonHighPercent>r.faces[0].wilsonLowPercent);});
test("invalid locally stored observations are rejected",()=>{assert.equal(readOutcomeStore([{face:9,timestamp:"2026-01-01",method:"phone-sensor"},{face:2,timestamp:"bad",method:"phone-sensor"}]).length,0);});
test("high rate frame analysis and sparse fallback",()=>{const a=Array.from({length:61},(_,i)=>({t:i/60,cx:.5+Math.sin(i/5)*.1,cy:.5+Math.cos(i/5)*.1}));const r=analyzeMotionFrames(a);assert.ok(r.measuredFps>59);assert.ok(r.peakSpeedPxPerSecond>0);assert.equal(r.quality,"HIGH_RATE_CAPTURE");assert.equal(analyzeMotionFrames([{t:0,cx:0,cy:0}]).quality,"INSUFFICIENT_FRAMES");});
test("physics inputs fail closed on invalid acceleration and quaternions",async()=>{
 const {sanitizeAcceleration,normalizeQuaternion}=await import("./dice-intelligence.mjs");
 assert.deepEqual(sanitizeAcceleration([1,2,3]),[1,2,3]);
 assert.deepEqual(sanitizeAcceleration([1,NaN,3]),[0,-9.81,0]);
 assert.deepEqual(normalizeQuaternion([0,0,0,0]),[1,0,0,0]);
 const q=normalizeQuaternion([2,0,0,0]);assert.deepEqual(q,[1,0,0,0]);
 assert.deepEqual(normalizeQuaternion([1,Infinity,0,0]),[1,0,0,0]);
});
