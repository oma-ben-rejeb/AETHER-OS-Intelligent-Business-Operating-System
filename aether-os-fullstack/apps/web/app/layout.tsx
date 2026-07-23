import "./globals.css";
import type {Metadata} from "next";
export const metadata:Metadata={title:"AETHER OS — Intelligent Business Operating System",description:"AI-native business operating system with real-time intelligence and cinematic 3D experience."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
