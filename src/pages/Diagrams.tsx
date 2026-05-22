import React, { useState } from 'react';
import { Heading1, Heading2, BodyText, Subheading, EquationText, Heading4, Heading5 } from '../components/Typography';
import { Card, CardBody, CardHeader } from '../components/Card';
import { Divider } from '../components/Divider';
import { Info, HelpCircle } from 'lucide-react';

type DiagramState = 'stationary' | 'inclined' | 'moving';

export const Diagrams: React.FC = () => {
  const [activeTab, setActiveTab] = useState<DiagramState>('stationary');

  return (
    <div className="space-y-8 py-4 fade-in">
      {/* Page Header */}
      <div className="space-y-2">
        <Subheading>Visual Lab Laboratory</Subheading>
        <Heading1 className="font-serif">Diagram & Flow Visualisation</Heading1>
        <BodyText className="text-brand-navy-600 text-sm md:text-base max-w-3xl">
          Visualise the vector dynamics and stream trajectories of high-speed fluid jets striking flat, inclined, and curved target profiles.
        </BodyText>
      </div>

      <Divider />

      {/* Tab Selectors */}
      <div className="flex border-b border-brand-navy-200">
        <button
          onClick={() => setActiveTab('stationary')}
          className={`px-4 py-2.5 font-sans font-medium text-xs md:text-sm transition-colors border-b-2 -mb-px ${
            activeTab === 'stationary'
              ? 'border-academic-accent text-academic-accent font-semibold'
              : 'border-transparent text-brand-navy-600 hover:text-brand-navy-950 hover:border-brand-navy-300'
          }`}
        >
          Stationary Flat Plate
        </button>
        <button
          onClick={() => setActiveTab('inclined')}
          className={`px-4 py-2.5 font-sans font-medium text-xs md:text-sm transition-colors border-b-2 -mb-px ${
            activeTab === 'inclined'
              ? 'border-academic-accent text-academic-accent font-semibold'
              : 'border-transparent text-brand-navy-600 hover:text-brand-navy-950 hover:border-brand-navy-300'
          }`}
        >
          Inclined Flat Plate
        </button>
        <button
          onClick={() => setActiveTab('moving')}
          className={`px-4 py-2.5 font-sans font-medium text-xs md:text-sm transition-colors border-b-2 -mb-px ${
            activeTab === 'moving'
              ? 'border-academic-accent text-academic-accent font-semibold'
              : 'border-transparent text-brand-navy-600 hover:text-brand-navy-950 hover:border-brand-navy-300'
          }`}
        >
          Moving Curved Vane
        </button>
      </div>

      {/* Main Workspace (Diagram + Sidebar) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Visual Canvas */}
        <div className="lg:col-span-8 space-y-6">
          <Card>
            <CardHeader className="bg-brand-navy-50/50 flex items-center justify-between">
              <span className="font-serif text-sm font-semibold tracking-wide uppercase text-brand-navy-900">
                {activeTab === 'stationary' && 'Flat Plate Normal Impact'}
                {activeTab === 'inclined' && 'Flat Plate Angled Impact'}
                {activeTab === 'moving' && 'Moving Curved Blade Bucket'}
              </span>
              <span className="text-[10px] bg-brand-navy-100 text-brand-navy-800 px-2 py-0.5 rounded font-mono font-bold uppercase tracking-wider">
                Interactive Schematic
              </span>
            </CardHeader>
            <CardBody className="bg-white p-4 md:p-6 flex items-center justify-center">
              
              {/* Diagram 1: Stationary Flat Plate */}
              {activeTab === 'stationary' && (
                <svg role="img" aria-label="Fluid jet normal impact on a stationary perpendicular plate" viewBox="0 0 500 350" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto max-w-lg text-brand-navy-900">
                  <defs>
                    <marker id="arrow-base" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
                    </marker>
                    <marker id="arrow-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 0 L 10 5 L 0 10 z" fill="#0284c7" />
                    </marker>
                  </defs>

                  {/* Tech Grid */}
                  <g stroke="#e2e8f0" strokeWidth="0.5" strokeDasharray="3 3">
                    <line x1="50" y1="0" x2="50" y2="350" /><line x1="150" y1="0" x2="150" y2="350" />
                    <line x1="250" y1="0" x2="250" y2="350" /><line x1="350" y1="0" x2="350" y2="350" />
                    <line x1="450" y1="0" x2="450" y2="350" />
                    <line x1="0" y1="50" x2="500" y2="50" /><line x1="0" y1="150" x2="500" y2="150" />
                    <line x1="0" y1="250" x2="500" y2="250" />
                  </g>

                  {/* Nozzle */}
                  <path d="M 30 155 L 90 155 L 120 165 L 120 185 L 90 195 L 30 195 Z" fill="#334155" stroke="#0f172a" strokeWidth="1.5" />
                  <rect x="120" y="169" width="8" height="12" fill="#1e293b" stroke="#0f172a" strokeWidth="1" />

                  {/* Incoming Jet Stream */}
                  <path d="M 128 171 L 285 171 L 285 179 L 128 179 Z" fill="#e0f2fe" opacity="0.4" />
                  <line x1="128" y1="175" x2="278" y2="175" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="8 6" className="animate-fluid-flow" />
                  <line x1="128" y1="175" x2="280" y2="175" stroke="#0284c7" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />

                  {/* Deflected Stream (Top half) */}
                  <path d="M 285 171 Q 290 171 290 166 L 290 60 L 298 60 L 298 171 Z" fill="#e0f2fe" opacity="0.4" />
                  <line x1="294" y1="171" x2="294" y2="60" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="8 6" className="animate-fluid-flow" />
                  <line x1="294" y1="60" x2="294" y2="40" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="3 2" markerEnd="url(#arrow-blue)" />

                  {/* Deflected Stream (Bottom half) */}
                  <path d="M 285 179 Q 290 179 290 184 L 290 290 L 298 290 L 298 179 Z" fill="#e0f2fe" opacity="0.4" />
                  <line x1="294" y1="179" x2="294" y2="290" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="8 6" className="animate-fluid-flow" />
                  <line x1="294" y1="290" x2="294" y2="310" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="3 2" markerEnd="url(#arrow-blue)" />

                  {/* Vertical Plate */}
                  <rect x="306" y="50" width="10" height="250" fill="#475569" stroke="#0f172a" strokeWidth="2" rx="2" />
                  
                  {/* Plate Ground Mount Anchor */}
                  <rect x="290" y="300" width="42" height="6" fill="#1e293b" opacity="0.8" />
                  <line x1="285" y1="306" x2="337" y2="306" stroke="#0f172a" strokeWidth="2.5" />
                  <line x1="288" y1="306" x2="280" y2="314" stroke="#475569" strokeWidth="1" />
                  <line x1="298" y1="306" x2="290" y2="314" stroke="#475569" strokeWidth="1" />
                  <line x1="308" y1="306" x2="300" y2="314" stroke="#475569" strokeWidth="1" />
                  <line x1="318" y1="306" x2="310" y2="314" stroke="#475569" strokeWidth="1" />
                  <line x1="328" y1="306" x2="320" y2="314" stroke="#475569" strokeWidth="1" />

                  {/* Forces and Dimension Labels */}
                  {/* Normal Force (Fx) */}
                  <line x1="280" y1="175" x2="350" y2="175" stroke="#b45309" strokeWidth="2.5" markerEnd="url(#arrow-base)" />
                  <text x="340" y="195" fill="#b45309" fontFamily="var(--font-mono)" fontSize="13" fontWeight="bold">Fx</text>
                  <text x="340" y="210" fill="#475569" fontFamily="var(--font-sans)" fontSize="9">Normal Thrust</text>

                  {/* Inlet speed V */}
                  <text x="180" y="155" fill="#0284c7" fontFamily="var(--font-mono)" fontSize="12" fontWeight="semibold">V</text>
                  
                  {/* Angle marking (90 degrees deflection) */}
                  <path d="M 270 175 A 25 25 0 0 1 294 150" stroke="#475569" strokeWidth="1" fill="none" />
                  <rect x="284" y="165" width="6" height="6" fill="none" stroke="#475569" strokeWidth="1" />
                  <text x="250" y="150" fill="#475569" fontFamily="var(--font-sans)" fontSize="9" fontStyle="italic">Deflection = 90°</text>

                  {/* Plate label */}
                  <text x="325" y="42" fill="#0f172a" fontFamily="var(--font-serif)" fontSize="11" fontWeight="bold">Stationary Plate</text>
                </svg>
              )}

              {/* Diagram 2: Inclined Flat Plate */}
              {activeTab === 'inclined' && (
                <svg role="img" aria-label="Fluid jet impact on an inclined stationary plate at angle theta" viewBox="0 0 500 350" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto max-w-lg text-brand-navy-900">
                  <defs>
                    <marker id="arrow-base" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
                    </marker>
                    <marker id="arrow-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 0 L 10 5 L 0 10 z" fill="#0284c7" />
                    </marker>
                    <marker id="arrow-gold" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 0 L 10 5 L 0 10 z" fill="#b45309" />
                    </marker>
                  </defs>

                  {/* Tech Grid */}
                  <g stroke="#e2e8f0" strokeWidth="0.5" strokeDasharray="3 3">
                    <line x1="50" y1="0" x2="50" y2="350" /><line x1="150" y1="0" x2="150" y2="350" />
                    <line x1="250" y1="0" x2="250" y2="350" /><line x1="350" y1="0" x2="350" y2="350" />
                    <line x1="450" y1="0" x2="450" y2="350" />
                    <line x1="0" y1="50" x2="500" y2="50" /><line x1="0" y1="150" x2="500" y2="150" />
                    <line x1="0" y1="250" x2="500" y2="250" />
                  </g>

                  {/* Nozzle */}
                  <path d="M 30 155 L 90 155 L 120 165 L 120 185 L 90 195 L 30 195 Z" fill="#334155" stroke="#0f172a" strokeWidth="1.5" />
                  <rect x="120" y="169" width="8" height="12" fill="#1e293b" stroke="#0f172a" strokeWidth="1" />

                  {/* Jet Axis */}
                  <line x1="128" y1="175" x2="380" y2="175" stroke="#475569" strokeWidth="1" strokeDasharray="4 4" />

                  {/* Inclined Plate: angle = 60 degrees to horizontal (30 degrees from vertical) */}
                  {/* Anchor Point is at (290, 175) */}
                  <g transform="rotate(-30, 290, 175)">
                    {/* Plate */}
                    <rect x="285" y="50" width="10" height="250" fill="#475569" stroke="#0f172a" strokeWidth="2" rx="2" />
                    
                    {/* Deflected stream along plate (Upward/Positive s direction) */}
                    <path d="M 265 171 L 265 60 L 273 60 L 273 171 Z" fill="#e0f2fe" opacity="0.4" transform="translate(10, 0)" />
                    <line x1="280" y1="171" x2="280" y2="60" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="8 6" className="animate-fluid-flow" />
                    <line x1="280" y1="60" x2="280" y2="40" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="3 2" markerEnd="url(#arrow-blue)" />

                    {/* Deflected stream along plate (Downward/Negative s direction) */}
                    <path d="M 265 179 L 265 290 L 273 290 L 273 179 Z" fill="#e0f2fe" opacity="0.4" transform="translate(10, 0)" />
                    <line x1="280" y1="179" x2="280" y2="290" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="8 6" className="animate-fluid-flow" />
                    <line x1="280" y1="290" x2="280" y2="310" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="3 2" markerEnd="url(#arrow-blue)" />
                  </g>

                  {/* Incoming Jet Stream */}
                  <path d="M 128 171 L 270 171 L 270 179 L 128 179 Z" fill="#e0f2fe" opacity="0.4" />
                  <line x1="128" y1="175" x2="260" y2="175" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="8 6" className="animate-fluid-flow" />
                  
                  {/* Perpendicular Normal Force Fn */}
                  {/* Angle of Fn is 30 degrees (perpendicular to plate at 60 degrees) */}
                  <g transform="rotate(30, 290, 175)">
                    <line x1="290" y1="175" x2="370" y2="175" stroke="#b45309" strokeWidth="2" markerEnd="url(#arrow-gold)" />
                    <text x="355" y="165" fill="#b45309" fontFamily="var(--font-mono)" fontSize="12" fontWeight="bold">Fn</text>
                  </g>

                  {/* Horizontal Force Component Fx */}
                  <line x1="290" y1="175" x2="350" y2="175" stroke="#0f172a" strokeWidth="1.5" strokeDasharray="3 2" markerEnd="url(#arrow-base)" />
                  <text x="340" y="195" fill="#0f172a" fontFamily="var(--font-mono)" fontSize="11" fontWeight="bold">Fx = Fn sin&theta;</text>

                  {/* Angle marking theta */}
                  <path d="M 230 175 A 60 60 0 0 1 260 123" stroke="#b45309" strokeWidth="1.5" fill="none" />
                  <text x="215" y="145" fill="#b45309" fontFamily="var(--font-mono)" fontSize="13">&theta;</text>
                  
                  {/* Speed V */}
                  <text x="180" y="155" fill="#0284c7" fontFamily="var(--font-mono)" fontSize="12" fontWeight="semibold">V</text>

                  {/* Labels */}
                  <text x="375" y="80" fill="#0f172a" fontFamily="var(--font-serif)" fontSize="11" fontWeight="bold">Inclined Plate</text>
                  <text x="260" y="325" fill="#475569" fontFamily="var(--font-sans)" fontSize="9">Normal force Fn makes angle (90-&theta;) to jet axis</text>
                </svg>
              )}

              {/* Diagram 3: Moving Curved Vane */}
              {activeTab === 'moving' && (
                <svg role="img" aria-label="Fluid jet impact on a moving curved bucket showing inlet and outlet relative velocities" viewBox="0 0 500 350" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto max-w-lg text-brand-navy-900">
                  <defs>
                    <marker id="arrow-base" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
                    </marker>
                    <marker id="arrow-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 0 L 10 5 L 0 10 z" fill="#0284c7" />
                    </marker>
                    <marker id="arrow-gold" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 0 L 10 5 L 0 10 z" fill="#b45309" />
                    </marker>
                  </defs>

                  {/* Tech Grid */}
                  <g stroke="#e2e8f0" strokeWidth="0.5" strokeDasharray="3 3">
                    <line x1="50" y1="0" x2="50" y2="350" /><line x1="150" y1="0" x2="150" y2="350" />
                    <line x1="250" y1="0" x2="250" y2="350" /><line x1="350" y1="0" x2="350" y2="350" />
                    <line x1="450" y1="0" x2="450" y2="350" />
                    <line x1="0" y1="50" x2="500" y2="50" /><line x1="0" y1="150" x2="500" y2="150" />
                    <line x1="0" y1="250" x2="500" y2="250" />
                  </g>

                  {/* Nozzle */}
                  <path d="M 20 155 L 70 155 L 100 165 L 100 185 L 70 195 L 20 195 Z" fill="#334155" stroke="#0f172a" strokeWidth="1.5" />
                  <rect x="100" y="169" width="8" height="12" fill="#1e293b" stroke="#0f172a" strokeWidth="1" />

                  {/* Incoming Absolute Jet Stream V */}
                  <path d="M 108 171 L 280 171 L 280 179 L 108 179 Z" fill="#e0f2fe" opacity="0.4" />
                  <line x1="108" y1="175" x2="270" y2="175" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="8 6" className="animate-fluid-flow" />

                  {/* Moving Curved Vane (Position shifts slightly right to represent movement u) */}
                  <g transform="translate(30, 0)">
                    {/* Curved Vane */}
                    <path d="M 280 70 C 220 120 220 230 280 280" stroke="#f1f5f9" strokeWidth="6" strokeLinecap="round" fill="none" />
                    <path d="M 280 70 C 220 120 220 230 280 280" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" fill="none" />
                    
                    {/* Support connector stem */}
                    <rect x="210" y="171" width="28" height="8" fill="#475569" opacity="0.6" />
                    <line x1="220" y1="175" x2="160" y2="175" stroke="#0f172a" strokeWidth="2" />
                    
                    {/* Vane movement vector u */}
                    <line x1="160" y1="175" x2="200" y2="175" stroke="#b45309" strokeWidth="2" markerEnd="url(#arrow-gold)" />
                    <text x="175" y="193" fill="#b45309" fontFamily="var(--font-mono)" fontSize="11" fontWeight="bold">u</text>
                    
                    {/* Relative jet flow relative velocity Vr = V - u */}
                    <path d="M 240 171 Q 250 120 275 76" stroke="#0284c7" strokeWidth="3" fill="none" opacity="0.6" />
                    <line x1="275" y1="76" x2="295" y2="50" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="3 2" markerEnd="url(#arrow-blue)" />

                    <path d="M 240 179 Q 250 230 275 274" stroke="#0284c7" strokeWidth="3" fill="none" opacity="0.6" />
                    <line x1="275" y1="274" x2="295" y2="300" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="3 2" markerEnd="url(#arrow-blue)" />

                    {/* Vane label */}
                    <text x="290" y="165" fill="#0f172a" fontFamily="var(--font-serif)" fontSize="11" fontWeight="bold">Curved Vane</text>
                    <text x="290" y="178" fill="#475569" fontFamily="var(--font-sans)" fontSize="8">Moving at u m/s</text>

                    {/* Deflection Angle Arc */}
                    <line x1="250" y1="175" x2="370" y2="175" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />
                    <path d="M 310 175 A 60 60 0 0 0 290 123" stroke="#b45309" strokeWidth="1.5" fill="none" markerEnd="url(#arrow-gold)" />
                    <text x="305" y="145" fill="#b45309" fontFamily="var(--font-mono)" fontSize="12">&theta;</text>
                  </g>

                  {/* Absolute velocities vectors labeling */}
                  <text x="140" y="155" fill="#0284c7" fontFamily="var(--font-mono)" fontSize="11" fontWeight="bold">V</text>
                  <text x="220" y="155" fill="#0284c7" fontFamily="var(--font-sans)" fontSize="9">Relative flow entering: Vr₁ = V - u</text>
                </svg>
              )}

            </CardBody>
          </Card>
        </div>

        {/* Right Column: Explanations */}
        <div className="lg:col-span-4 space-y-6">
          <Card variant="featured">
            <CardHeader className="bg-brand-navy-50/50 flex items-center gap-2">
              <Info className="w-4 h-4 text-academic-accent" />
              <span className="font-serif text-sm font-semibold tracking-wide uppercase text-brand-navy-900">
                Physics Principles
              </span>
            </CardHeader>
            <CardBody className="space-y-4">
              
              {/* State 1 Text */}
              {activeTab === 'stationary' && (
                <div className="space-y-3 text-xs md:text-sm font-sans">
                  <Heading4 className="text-sm md:text-base font-bold pb-1.5">
                    Symmetrical Force Split
                  </Heading4>
                  <p className="text-brand-navy-700 leading-relaxed">
                    A stationary flat plate normal to the fluid jet deflects the jet stream symmetrically by exactly <strong>90 degrees</strong>.
                  </p>
                  <p className="text-brand-navy-700 leading-relaxed">
                    The final velocity component in the original direction of flow drops to <strong>zero</strong>. 
                    According to the momentum equation:
                  </p>
                  <EquationText className="text-xs">
                    Fx = &rho; &times; A &times; V&sup2;
                  </EquationText>
                  <p className="text-brand-navy-600 text-xs italic">
                    Because the target plate is stationary, no work is performed (Work = Fx &times; 0 = 0), and kinetic transfer efficiency is 0%.
                  </p>
                </div>
              )}

              {/* State 2 Text */}
              {activeTab === 'inclined' && (
                <div className="space-y-3 text-xs md:text-sm font-sans">
                  <Heading4 className="text-sm md:text-base font-bold pb-1.5">
                    Angled Deflection
                  </Heading4>
                  <p className="text-brand-navy-700 leading-relaxed">
                    When the plate is tilted at an angle <strong>&theta;</strong>, the jet strikes asymmetrically and flows parallel to the surface.
                  </p>
                  <p className="text-brand-navy-700 leading-relaxed">
                    The normal force vector <strong>Fn</strong> perpendicular to the plate surfaces scales with the sine of the angle:
                  </p>
                  <EquationText className="text-xs">
                    Fn = &rho; &times; A &times; V&sup2; &times; sin(&theta;)
                  </EquationText>
                  <p className="text-brand-navy-700 leading-relaxed">
                    The horizontal driving component <strong>Fx</strong> (in the direction of the jet) is:
                  </p>
                  <EquationText className="text-xs">
                    Fx = Fn &times; sin(&theta;) = &rho; A V&sup2; sin&sup2;(&theta;)
                  </EquationText>
                </div>
              )}

              {/* State 3 Text */}
              {activeTab === 'moving' && (
                <div className="space-y-3 text-xs md:text-sm font-sans">
                  <Heading4 className="text-sm md:text-base font-bold pb-1.5">
                    Momentum Extraction
                  </Heading4>
                  <p className="text-brand-navy-700 leading-relaxed">
                    For a curved vane moving horizontally at speed <strong>u</strong>, we must compute forces using the **relative velocity** entering the vane.
                  </p>
                  <p className="text-brand-navy-700 leading-relaxed">
                    The fluid enters the bucket with speed:
                  </p>
                  <EquationText className="text-xs">
                    Vr&sup1; = V - u
                  </EquationText>
                  <p className="text-brand-navy-700 leading-relaxed">
                    Deflected backwards by angle <strong>&theta;</strong>, the resulting dynamic force in the direction of motion is:
                  </p>
                  <EquationText className="text-xs">
                    Fx = &rho; &times; A &times; (V - u)&sup2; &times; (1 + cos&theta;)
                  </EquationText>
                  <p className="text-brand-navy-600 text-xs italic">
                    This force does work! Work done per second is: W = Fx &times; u, allowing turbine bucket efficiency analysis.
                  </p>
                </div>
              )}

            </CardBody>
          </Card>
        </div>
      </div>

      {/* Observations Section */}
      <section className="space-y-6 pt-4">
        <Heading2 className="font-serif">Vector Mechanics Observations</Heading2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <Card variant="accented">
            <CardBody className="space-y-2">
              <span className="text-[10px] font-bold text-brand-navy-600 uppercase tracking-widest font-mono block">Jet Deflection</span>
              <p className="text-xs md:text-sm text-brand-navy-700">
                {activeTab === 'stationary' && 'Deflects 90° vertically, dropping flow velocity along the axis of the jet to zero.'}
                {activeTab === 'inclined' && 'Splits along the plate surface at angle θ. Outflow speed remains V (ignoring friction).'}
                {activeTab === 'moving' && 'Deflects backwards through angle θ, reducing absolute outflow kinetic energy to extract power.'}
              </p>
            </CardBody>
          </Card>

          <Card variant="accented">
            <CardBody className="space-y-2">
              <span className="text-[10px] font-bold text-brand-navy-600 uppercase tracking-widest font-mono block">Thrust Generated</span>
              <p className="text-xs md:text-sm text-brand-navy-700">
                {activeTab === 'stationary' && 'Generates maximum possible static horizontal force, matching ρAV².'}
                {activeTab === 'inclined' && 'Reduces horizontal thrust to ρAV²sin²θ. Output drops as plate tilts away from flow.'}
                {activeTab === 'moving' && 'Generates force proportional to relative speed square, ρA(V-u)²(1+cosθ).'}
              </p>
            </CardBody>
          </Card>

          <Card variant="accented">
            <CardBody className="space-y-2">
              <span className="text-[10px] font-bold text-brand-navy-600 uppercase tracking-widest font-mono block">Mechanical Work</span>
              <p className="text-xs md:text-sm text-brand-navy-700">
                {activeTab === 'stationary' && 'No work performed because the plate does not move (u = 0). Energy is dissipated.'}
                {activeTab === 'inclined' && 'No work performed since the plate remains stationary (u = 0).'}
                {activeTab === 'moving' && 'Exerts mechanical power (Fx × u) onto the blade assembly, which rotates the turbine rotor.'}
              </p>
            </CardBody>
          </Card>

          <Card variant="accented">
            <CardBody className="space-y-2">
              <span className="text-[10px] font-bold text-brand-navy-600 uppercase tracking-widest font-mono block">Optimal efficiency</span>
              <p className="text-xs md:text-sm text-brand-navy-700">
                {activeTab === 'stationary' && 'Efficiency is 0% because there is no rotational displacement.'}
                {activeTab === 'inclined' && 'Efficiency is 0% as the inclined plate is fixed in place.'}
                {activeTab === 'moving' && 'Theoretical efficiency reaches maximum when vane speed is exactly half of jet speed: u = V / 2.'}
              </p>
            </CardBody>
          </Card>

        </div>
      </section>

      {/* Learning Note block */}
      <section className="bg-brand-navy-900 text-white rounded-xl p-6 border border-brand-navy-950 shadow flex items-start gap-4">
        <div className="p-2 bg-white/10 rounded border border-white/20 text-academic-accent mt-0.5">
          <HelpCircle className="w-5 h-5" />
        </div>
        <div className="space-y-1.5">
          <Heading5 className="text-white font-medium border-b-0 pb-0">Engineering Takeaway</Heading5>
          <p className="text-xs md:text-sm text-brand-navy-200 leading-relaxed font-sans font-light">
            By comparing these flow diagrams, notice how curvature and motion affect fluid energy transfer. 
            Curving the vane to deflect the jet through nearly 180° doubles the rate of momentum change compared to flat plates. 
            Adding motion allows us to extract this rate of momentum change as mechanical work, forming the basis for hydro-electric Pelton wheel turbines.
          </p>
        </div>
      </section>
    </div>
  );
};
