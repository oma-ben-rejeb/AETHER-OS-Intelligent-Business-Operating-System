"use client";
import {Canvas,useFrame} from "@react-three/fiber";
import {Float,MeshDistortMaterial,Stars} from "@react-three/drei";
import {useRef} from "react";
import * as THREE from "three";
function Core(){
  const ref=useRef<THREE.Mesh>(null!);
  useFrame((s)=>{ref.current.rotation.x=s.clock.elapsedTime*.12;ref.current.rotation.y=s.clock.elapsedTime*.2});
  return <group>
    <Float speed={1.8} rotationIntensity={1.2} floatIntensity={1.4}>
      <mesh ref={ref}><icosahedronGeometry args={[2.05,5]}/><MeshDistortMaterial color="#7c3aed" roughness={.15} metalness={.75} distort={.34} speed={2}/></mesh>
      <mesh rotation={[1.2,0,0]}><torusGeometry args={[2.45,.02,12,240]}/><meshBasicMaterial color="#67e8f9" transparent opacity={.7}/></mesh>
      <mesh rotation={[0,.8,.4]}><torusGeometry args={[2.8,.012,12,240]}/><meshBasicMaterial color="#f472b6" transparent opacity={.45}/></mesh>
    </Float>
  </group>
}
export default function HeroScene(){return <Canvas camera={{position:[0,0,7],fov:45}}>
  <ambientLight intensity={1.5}/><directionalLight position={[4,5,5]} intensity={4} color="#67e8f9"/><pointLight position={[-4,-3,3]} intensity={14} color="#ec4899"/><Core/><Stars radius={70} depth={28} count={1200} factor={2} fade speed={.5}/>
</Canvas>}
