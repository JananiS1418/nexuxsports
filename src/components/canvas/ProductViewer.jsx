import React, { Suspense, useMemo } from 'react';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import { Decal, OrbitControls, Environment, ContactShadows, Center, Float, useTexture } from '@react-three/drei';

function makeStickerTexture({ title, subtitle, accent = '#6366f1' }) {
    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    // Transparent background (so it feels like a sticker/decal)
    ctx.clearRect(0, 0, size, size);

    // Sticker panel
    const pad = 44;
    const radius = 44;
    const x = pad;
    const y = pad;
    const w = size - pad * 2;
    const h = size - pad * 2;

    ctx.save();
    ctx.beginPath();
    const r = radius;
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    ctx.clip();

    const bg = ctx.createLinearGradient(x, y, x + w, y + h);
    bg.addColorStop(0, 'rgba(15, 23, 42, 0.92)');
    bg.addColorStop(1, 'rgba(2, 6, 23, 0.92)');
    ctx.fillStyle = bg;
    ctx.fillRect(x, y, w, h);

    // Accent stripe
    ctx.fillStyle = accent;
    ctx.globalAlpha = 0.95;
    ctx.fillRect(x, y + 22, w, 14);
    ctx.globalAlpha = 1;

    // Border
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 6;
    ctx.strokeRect(x + 3, y + 3, w - 6, h - 6);

    // Title / subtitle
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';

    ctx.font = '800 54px system-ui, -apple-system, Segoe UI, Roboto, Arial';
    ctx.fillText((title || 'NEXUS').toUpperCase().slice(0, 14), x + 38, y + 70);

    ctx.font = '700 28px system-ui, -apple-system, Segoe UI, Roboto, Arial';
    ctx.fillStyle = 'rgba(255,255,255,0.72)';
    ctx.fillText((subtitle || 'PRO SERIES').toUpperCase().slice(0, 20), x + 38, y + 140);

    // Micro text
    ctx.font = '700 20px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace';
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.fillText('STUDIO LAB', x + 38, y + h - 74);
    ctx.fillText('CERTIFIED', x + w - 162, y + h - 74);

    ctx.restore();

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    texture.needsUpdate = true;
    return texture;
}

function PlaceholderModel({ modelType, color, accentColor, material, stickerEnabled, stickerText, productImage }) {
    // Load the product image as a texture
    const productTexture = useTexture(productImage);
    productTexture.colorSpace = THREE.SRGBColorSpace;

    // Translate "Material Finish" to Three.js properties
    const materialProps = {
        color: color,
        roughness: material === 'Glossy' ? 0.1 : material === 'Matte' ? 0.8 : material === 'Metallic' ? 0.2 : 0.5,
        metalness: material === 'Metallic' ? 0.8 : material === 'Glossy' ? 0.2 : 0.1,
        envMapIntensity: material === 'Glossy' || material === 'Metallic' ? 1.5 : 0.5,
    };

    const stickerMap = useMemo(() => {
        if (!stickerEnabled) return null;
        return makeStickerTexture({
            title: stickerText?.trim() ? stickerText.trim() : 'Nexus',
            subtitle: material,
            accent: accentColor || '#6366f1',
        });
    }, [stickerEnabled, stickerText, material, accentColor]);

    // Render different primitives based on the product type
    switch (modelType) {
        case 'ball':
            return (
                <mesh castShadow receiveShadow>
                    <sphereGeometry args={[1.5, 64, 64]} />
                    <meshStandardMaterial {...materialProps} />
                    {productTexture && (
                        <Decal
                            position={[0, 0, 1.4]}
                            rotation={[0, 0, 0]}
                            scale={1.2}
                            map={productTexture}
                        />
                    )}
                    {stickerMap && (
                        <Decal
                            position={[0, 0.6, 1.3]}
                            rotation={[0, 0, 0]}
                            scale={0.7}
                            map={stickerMap}
                            polygonOffset
                            polygonOffsetFactor={-4}
                        />
                    )}
                </mesh>
            );
        case 'bat':
            return (
                <group>
                    {/* Bat Blade */}
                    <mesh castShadow receiveShadow position={[0, -1, 0]}>
                        <boxGeometry args={[1, 3.5, 0.3]} />
                        <meshStandardMaterial {...materialProps} />
                        {productTexture && (
                            <Decal
                                position={[0, 0, 0.16]}
                                rotation={[0, 0, 0]}
                                scale={[0.8, 1.8, 1]}
                                map={productTexture}
                            />
                        )}
                        {stickerMap && (
                            <Decal
                                position={[0, 0.8, 0.16]}
                                rotation={[0, 0, 0]}
                                scale={[0.8, 1.1, 1]}
                                map={stickerMap}
                                polygonOffset
                                polygonOffsetFactor={-4}
                            />
                        )}
                    </mesh>
                    {/* Handle */}
                    <mesh castShadow position={[0, 1.5, 0]}>
                        <cylinderGeometry args={[0.2, 0.2, 1.5, 32]} />
                        <meshStandardMaterial color="#333333" roughness={0.9} />
                    </mesh>
                </group>
            );
        case 'helmet':
            return (
                <group>
                    <mesh castShadow receiveShadow>
                        <sphereGeometry args={[1.4, 48, 48, 0, Math.PI * 2, 0, Math.PI / 1.35]} />
                        <meshStandardMaterial {...materialProps} />
                        {productTexture && (
                            <Decal
                                position={[0, 0, 1.3]}
                                rotation={[0, 0, 0]}
                                scale={1.1}
                                map={productTexture}
                            />
                        )}
                        {stickerMap && (
                            <Decal
                                position={[0, 0.65, 1.15]}
                                rotation={[0, 0, 0]}
                                scale={0.65}
                                map={stickerMap}
                                polygonOffset
                                polygonOffsetFactor={-4}
                            />
                        )}
                    </mesh>
                    {/* Simple grille */}
                    <mesh position={[0, -0.1, 1.1]} castShadow>
                        <torusGeometry args={[0.7, 0.05, 16, 80, Math.PI]} />
                        <meshStandardMaterial color="#a3a3a3" roughness={0.35} metalness={0.9} />
                    </mesh>
                </group>
            );
        case 'racket':
            return (
                <group>
                    {/* Head */}
                    <mesh castShadow position={[0, 1.5, 0]}>
                        <torusGeometry args={[1, 0.1, 16, 100]} />
                        <meshStandardMaterial {...materialProps} />
                        {productTexture && (
                            <Decal
                                position={[0, 0, 0.15]}
                                rotation={[0, 0, 0]}
                                scale={1.2}
                                map={productTexture}
                            />
                        )}
                        {stickerMap && (
                            <Decal
                                position={[0.4, 0.0, 0.12]}
                                rotation={[0, 0, 0]}
                                scale={0.4}
                                map={stickerMap}
                                polygonOffset
                                polygonOffsetFactor={-4}
                            />
                        )}
                    </mesh>
                    {/* Shaft */}
                    <mesh castShadow position={[0, -0.5, 0]}>
                        <cylinderGeometry args={[0.08, 0.08, 2, 32]} />
                        <meshStandardMaterial {...materialProps} />
                    </mesh>
                    {/* Grip */}
                    <mesh castShadow position={[0, -1.8, 0]}>
                        <cylinderGeometry args={[0.15, 0.15, 1.2, 32]} />
                        <meshStandardMaterial color="#222" roughness={0.9} />
                    </mesh>
                </group>
            );
        case 'boots':
        case 'shoes':
            return (
                <group rotation={[0.1, -0.6, 0]}>
                    {/* Sole */}
                    <mesh castShadow receiveShadow position={[0, -0.55, 0]} rotation={[0.1, 0, 0]}>
                        <boxGeometry args={[2.6, 0.45, 1]} />
                        <meshStandardMaterial color={accentColor || '#6366f1'} roughness={0.65} metalness={0.05} />
                    </mesh>
                    {/* Upper */}
                    <mesh castShadow receiveShadow position={[0, 0, 0]}>
                        <capsuleGeometry args={[0.65, 1.6, 10, 24]} />
                        <meshStandardMaterial {...materialProps} />
                        {productTexture && (
                            <Decal
                                position={[0.6, 0.1, 0.4]}
                                rotation={[0, Math.PI / 2, 0]}
                                scale={0.85}
                                map={productTexture}
                            />
                        )}
                        {stickerMap && (
                            <Decal
                                position={[0.7, 0.6, 0.35]}
                                rotation={[0, Math.PI / 2, 0]}
                                scale={0.45}
                                map={stickerMap}
                                polygonOffset
                                polygonOffsetFactor={-4}
                            />
                        )}
                    </mesh>
                    {/* Laces */}
                    <mesh castShadow position={[0.0, 0.35, 0.25]}>
                        <boxGeometry args={[1.2, 0.08, 0.5]} />
                        <meshStandardMaterial color="#e5e7eb" roughness={0.8} />
                    </mesh>
                </group>
            );
        case 'gloves':
            return (
                <group>
                    <mesh castShadow receiveShadow position={[-0.65, 0, 0]} rotation={[0, 0.25, 0]}>
                        <boxGeometry args={[1.1, 1.5, 0.5]} />
                        <meshStandardMaterial {...materialProps} />
                        {productTexture && (
                            <Decal
                                position={[0, 0, 0.28]}
                                rotation={[0, 0, 0]}
                                scale={0.85}
                                map={productTexture}
                            />
                        )}
                        {stickerMap && (
                            <Decal
                                position={[0, 0.4, 0.28]}
                                rotation={[0, 0, 0]}
                                scale={0.45}
                                map={stickerMap}
                                polygonOffset
                                polygonOffsetFactor={-4}
                            />
                        )}
                    </mesh>
                    <mesh castShadow receiveShadow position={[0.65, 0, 0]} rotation={[0, -0.25, 0]}>
                        <boxGeometry args={[1.1, 1.5, 0.5]} />
                        <meshStandardMaterial {...materialProps} />
                    </mesh>
                </group>
            );
        case 'hoop':
            return (
                <group>
                    {/* Backboard */}
                    <mesh castShadow receiveShadow position={[0, 1.2, -0.2]}>
                        <boxGeometry args={[3.2, 2.2, 0.15]} />
                        <meshStandardMaterial color="#e2e8f0" roughness={0.35} metalness={0.05} />
                    </mesh>
                    {/* Rim */}
                    <mesh castShadow receiveShadow position={[0, 0.5, 0.8]} rotation={[Math.PI / 2, 0, 0]}>
                        <torusGeometry args={[0.75, 0.07, 16, 60]} />
                        <meshStandardMaterial color={accentColor || '#f97316'} roughness={0.25} metalness={0.6} />
                        {productTexture && (
                            <Decal
                                position={[0, 0, 0.08]}
                                rotation={[0, 0, 0]}
                                scale={0.4}
                                map={productTexture}
                            />
                        )}
                    </mesh>
                    {/* Pole */}
                    <mesh castShadow receiveShadow position={[0, -0.8, 0]}>
                        <cylinderGeometry args={[0.12, 0.12, 2.6, 20]} />
                        <meshStandardMaterial color="#0f172a" roughness={0.7} />
                    </mesh>
                </group>
            );
        case 'dumbbells':
            return (
                <group>
                    {/* Handle */}
                    <mesh castShadow receiveShadow>
                        <cylinderGeometry args={[0.18, 0.18, 2.6, 24]} />
                        <meshStandardMaterial color="#cbd5e1" roughness={0.3} metalness={0.9} />
                    </mesh>
                    {/* Plates */}
                    {[-1.1, 1.1].map((x) => (
                        <mesh key={x} castShadow receiveShadow position={[x, 0, 0]}>
                            <cylinderGeometry args={[0.65, 0.65, 0.55, 32]} />
                            <meshStandardMaterial {...materialProps} />
                            {productTexture && x === 1.1 && (
                                <Decal
                                    position={[0, 0, 0.28]}
                                    rotation={[0, 0, 0]}
                                    scale={0.8}
                                    map={productTexture}
                                />
                            )}
                        </mesh>
                    ))}
                    {stickerMap && (
                        <mesh castShadow receiveShadow position={[1.1, 0, 0.28]}>
                            <planeGeometry args={[0.9, 0.9]} />
                            <meshStandardMaterial map={stickerMap} transparent opacity={0.98} />
                        </mesh>
                    )}
                </group>
            );
        case 'kettlebell':
            return (
                <group>
                    <mesh castShadow receiveShadow position={[0, -0.2, 0]}>
                        <sphereGeometry args={[1.25, 48, 48]} />
                        <meshStandardMaterial {...materialProps} />
                        {productTexture && (
                            <Decal
                                position={[0, -0.4, 1.05]}
                                rotation={[0, 0, 0]}
                                scale={1.2}
                                map={productTexture}
                            />
                        )}
                        {stickerMap && (
                            <Decal
                                position={[0, 0.45, 1.05]}
                                rotation={[0, 0, 0]}
                                scale={0.45}
                                map={stickerMap}
                                polygonOffset
                                polygonOffsetFactor={-4}
                            />
                        )}
                    </mesh>
                    <mesh castShadow receiveShadow position={[0, 1.0, 0]}>
                        <torusGeometry args={[0.65, 0.18, 18, 60]} />
                        <meshStandardMaterial color={accentColor || '#0f172a'} roughness={0.45} metalness={0.2} />
                    </mesh>
                </group>
            );
        case 'watch':
            return (
                <group rotation={[0.15, -0.5, 0]}>
                    {/* Strap */}
                    <mesh castShadow receiveShadow position={[0, -0.25, 0]}>
                        <boxGeometry args={[1.6, 3.4, 0.22]} />
                        <meshStandardMaterial color="#111827" roughness={0.85} />
                    </mesh>
                    {/* Case */}
                    <mesh castShadow receiveShadow position={[0, 0.5, 0.12]}>
                        <cylinderGeometry args={[0.85, 0.85, 0.35, 36]} />
                        <meshStandardMaterial color={accentColor || '#6366f1'} roughness={0.35} metalness={0.85} />
                    </mesh>
                    {/* Screen */}
                    <mesh castShadow receiveShadow position={[0, 0.5, 0.32]}>
                        <circleGeometry args={[0.7, 40]} />
                        <meshStandardMaterial color={color} roughness={0.1} metalness={0.15} emissive={new THREE.Color(color)} emissiveIntensity={0.25} />
                        {productTexture && (
                            <Decal
                                position={[0, 0, 0.1]}
                                rotation={[0, 0, 0]}
                                scale={1.1}
                                map={productTexture}
                            />
                        )}
                    </mesh>
                </group>
            );
        case 'rugbyBall':
            return (
                <mesh castShadow receiveShadow rotation={[0, 0.5, 0]} scale={[1.55, 1.0, 1.0]}>
                    <sphereGeometry args={[1.4, 64, 64]} />
                    <meshStandardMaterial {...materialProps} />
                    {productTexture && (
                        <Decal
                            position={[0, 0, 1.3]}
                            rotation={[0, 0, 0]}
                            scale={1.2}
                            map={productTexture}
                        />
                    )}
                    {stickerMap && (
                        <Decal
                            position={[0, 0.6, 1.2]}
                            rotation={[0, 0, 0]}
                            scale={0.5}
                            map={stickerMap}
                            polygonOffset
                            polygonOffsetFactor={-4}
                        />
                    )}
                </mesh>
            );
        case 'goggles':
            return (
                <group rotation={[0.1, 0.4, 0]}>
                    <mesh castShadow receiveShadow position={[-0.75, 0, 0]}>
                        <torusGeometry args={[0.55, 0.18, 18, 60]} />
                        <meshStandardMaterial {...materialProps} />
                    </mesh>
                    <mesh castShadow receiveShadow position={[0.75, 0, 0]}>
                        <torusGeometry args={[0.55, 0.18, 18, 60]} />
                        <meshStandardMaterial {...materialProps} />
                    </mesh>
                    <mesh castShadow receiveShadow position={[0, 0, 0.1]}>
                        <boxGeometry args={[1.4, 0.2, 0.08]} />
                        <meshStandardMaterial color={accentColor || '#6366f1'} roughness={0.6} />
                    </mesh>
                    {productTexture && (
                        <mesh castShadow receiveShadow position={[0, 0.5, 0.2]}>
                            <planeGeometry args={[1.2, 0.8]} />
                            <meshStandardMaterial map={productTexture} transparent />
                        </mesh>
                    )}
                </group>
            );
        case 'mat':
            return (
                <group rotation={[0.0, -0.5, 0]}>
                    <mesh castShadow receiveShadow>
                        <boxGeometry args={[3.2, 0.18, 1.6]} />
                        <meshStandardMaterial {...materialProps} />
                        {productTexture && (
                            <Decal
                                position={[0, 0.1, 0.0]}
                                rotation={[-Math.PI / 2, 0, 0]}
                                scale={[1.8, 1.2, 1]}
                                map={productTexture}
                            />
                        )}
                        {stickerMap && (
                            <Decal
                                position={[1.0, 0.1, 0.4]}
                                rotation={[-Math.PI / 2, 0, 0]}
                                scale={[0.8, 0.4, 1]}
                                map={stickerMap}
                                polygonOffset
                                polygonOffsetFactor={-4}
                            />
                        )}
                    </mesh>
                </group>
            );
        default:
            return (
                <mesh castShadow receiveShadow>
                    <boxGeometry args={[2, 2, 2]} />
                    <meshStandardMaterial {...materialProps} />
                </mesh>
            );
    }
}

export default function ProductViewer({ modelType, color, accentColor, material, stickerEnabled, stickerText, productImage }) {
    return (
        <Canvas shadows camera={{ position: [0, 0, 6], fov: 45 }}>
            {/* Lighting & Environment */}
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
            <Environment preset="city" />

            {/* 3D Scene */}
            <Suspense fallback={null}>
                <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
                    <Center>
                        <PlaceholderModel
                            modelType={modelType}
                            color={color}
                            accentColor={accentColor}
                            material={material}
                            stickerEnabled={stickerEnabled}
                            stickerText={stickerText}
                            productImage={productImage}
                        />
                    </Center>
                </Float>

                {/* Soft shadow directly underneath the item */}
                <ContactShadows position={[0, -2.5, 0]} opacity={0.4} scale={10} blur={2.5} far={4} />
            </Suspense>

            {/* Interactions */}
            <OrbitControls
                enablePan={false}
                enableZoom={true}
                minDistance={3}
                maxDistance={10}
                autoRotate={false}
            />
        </Canvas>
    );
}
