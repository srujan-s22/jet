import React from 'react';
import { Heading1, Heading2, Heading3, BodyText, Subheading, Heading5 } from '../components/Typography';
import { Card, CardBody, CardHeader, CardFooter } from '../components/Card';
import { Button } from '../components/Button';
import { Divider } from '../components/Divider';
import { BookOpen, Image as ImageIcon, Calculator, FileText, Target, ShieldCheck, Compass, Zap } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-16 py-4">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-brand-navy-900 text-white rounded-2xl border border-brand-navy-950 shadow-md">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--color-brand-navy-800),transparent)] opacity-60"></div>
        <div className="relative max-w-7xl mx-auto px-6 py-12 md:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Heading and CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <Subheading className="text-academic-accent tracking-widest">Fluid Mechanics Education Portal</Subheading>
            <Heading1 className="text-white text-4xl md:text-5xl lg:text-6xl font-light font-serif">
              Impact of Jet on Vanes
            </Heading1>
            <p className="text-brand-navy-100 font-sans text-base md:text-lg leading-relaxed font-light">
              An interactive reference guide and analytical sandbox exploring momentum transfer, hydrodynamic forces, and fluid-to-surface interaction. Study key turbine bucket behaviors through vector dynamics and real-time solvers.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Button 
                variant="accent" 
                onClick={() => onNavigate('theory')} 
                className="text-sm font-semibold px-5 py-2.5"
              >
                Read Theory
              </Button>
              <Button 
                variant="outline" 
                onClick={() => onNavigate('calculator')} 
                className="text-white border-white/20 hover:bg-white/10 hover:border-white/40 text-sm font-semibold px-5 py-2.5"
              >
                Open Calculator
              </Button>
            </div>
          </div>

          {/* Right Column: Inline Fluid Jet SVG Schematic */}
          <div className="lg:col-span-5 bg-white/5 rounded-xl p-4 md:p-6 border border-white/10 backdrop-blur-sm">
            <svg role="img" aria-label="Schematic vector diagram of fluid jet impact on a curved vane" viewBox="0 0 500 350" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto text-white">
              <defs>
                <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#f8fafc" />
                </marker>
                <marker id="arrow-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#0284c7" />
                </marker>
                <marker id="arrow-gold" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#b45309" />
                </marker>
              </defs>

              {/* Grid lines for laboratory journal styling */}
              <g stroke="#ffffff" strokeWidth="0.5" strokeDasharray="3 4" opacity="0.1">
                <line x1="50" y1="0" x2="50" y2="350" />
                <line x1="150" y1="0" x2="150" y2="350" />
                <line x1="250" y1="0" x2="250" y2="350" />
                <line x1="350" y1="0" x2="350" y2="350" />
                <line x1="450" y1="0" x2="450" y2="350" />
                <line x1="0" y1="50" x2="500" y2="50" />
                <line x1="0" y1="150" x2="500" y2="150" />
                <line x1="0" y1="250" x2="500" y2="250" />
              </g>

              {/* Jet Nozzle Assembly */}
              <path d="M 20 155 L 70 155 L 100 165 L 100 185 L 70 195 L 20 195 Z" fill="#475569" stroke="#94a3b8" strokeWidth="1.5" />
              <rect x="100" y="169" width="8" height="12" fill="#1e293b" stroke="#94a3b8" strokeWidth="1" />

              {/* Incoming Fluid Jet */}
              <path d="M 108 171 L 270 171 L 270 179 L 108 179 Z" fill="#0284c7" opacity="0.25" />
              <line x1="108" y1="175" x2="265" y2="175" stroke="#0284c7" strokeWidth="2" strokeDasharray="4 2" markerEnd="url(#arrow-blue)" />

              {/* Symmetric Curved Bucket/Vane */}
              <path d="M 310 70 C 250 120 250 230 310 280" stroke="#f1f5f9" strokeWidth="6" strokeLinecap="round" fill="none" />
              <path d="M 310 70 C 250 120 250 230 310 280" stroke="#94a3b8" strokeWidth="1" strokeLinecap="round" fill="none" />
              
              {/* Vane Ground Anchor Stem */}
              <rect x="238" y="171" width="30" height="8" fill="#475569" opacity="0.6" />
              <line x1="250" y1="175" x2="190" y2="175" stroke="#94a3b8" strokeWidth="2" />
              <line x1="190" y1="150" x2="190" y2="200" stroke="#f1f5f9" strokeWidth="2" />
              <line x1="190" y1="150" x2="180" y2="160" stroke="#94a3b8" strokeWidth="1" />
              <line x1="190" y1="160" x2="180" y2="170" stroke="#94a3b8" strokeWidth="1" />
              <line x1="190" y1="170" x2="180" y2="180" stroke="#94a3b8" strokeWidth="1" />
              <line x1="190" y1="180" x2="180" y2="190" stroke="#94a3b8" strokeWidth="1" />
              <line x1="190" y1="190" x2="180" y2="200" stroke="#94a3b8" strokeWidth="1" />

              {/* Deflected fluid vectors */}
              <path d="M 268 171 Q 278 120 305 76" stroke="#0284c7" strokeWidth="4" fill="none" opacity="0.6" />
              <line x1="305" y1="76" x2="325" y2="50" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="3 2" markerEnd="url(#arrow-blue)" />

              <path d="M 268 179 Q 278 230 305 274" stroke="#0284c7" strokeWidth="4" fill="none" opacity="0.6" />
              <line x1="305" y1="274" x2="325" y2="300" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="3 2" markerEnd="url(#arrow-blue)" />

              {/* Engineering Force FX Arrow */}
              <line x1="250" y1="175" x2="320" y2="175" stroke="#f8fafc" strokeWidth="2" markerEnd="url(#arrow)" />

              {/* Vector Labels */}
              <text x="145" y="160" fill="#0284c7" fontStyle="italic" fontFamily="var(--font-mono)" fontSize="12">V₁</text>
              <text x="305" y="195" fill="#f8fafc" fontFamily="var(--font-mono)" fontSize="12" fontWeight="bold">Fx</text>
              <text x="305" y="210" fill="#94a3b8" fontFamily="var(--font-sans)" fontSize="8">Impact Force</text>

              {/* Deflection Angle Arc */}
              <line x1="270" y1="175" x2="410" y2="175" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />
              <path d="M 340 175 A 70 70 0 0 0 318 120" stroke="#b45309" strokeWidth="1.5" fill="none" markerEnd="url(#arrow-gold)" />
              <text x="335" y="145" fill="#b45309" fontFamily="var(--font-mono)" fontSize="12">&theta;</text>
              <text x="355" y="135" fill="#94a3b8" fontFamily="var(--font-sans)" fontSize="8" fontStyle="italic">Deflection Angle</text>
            </svg>
          </div>
        </div>
      </section>

      {/* 2. Intro / Overview Section */}
      <section className="bg-white rounded-xl p-8 md:p-10 border border-brand-navy-200/60 shadow-[0_1px_3px_rgba(15,23,42,0.05)] max-w-4xl mx-auto space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-7 bg-brand-navy-900 rounded-full"></div>
          <Heading2 className="border-b-0 pb-0 font-serif text-2xl md:text-3xl m-0">Understanding Vane Impacts</Heading2>
        </div>
        <div className="space-y-4 text-brand-navy-700 leading-relaxed font-sans text-sm md:text-base">
          <p>
            When a high-velocity fluid jet emerges from a nozzle, it carries substantial momentum. If it strikes a target surface (known as a <strong>vane</strong>), the velocity of the fluid changes, causing a corresponding change in momentum. According to Newton's Second Law, this momentum change generates a hydrodynamic force exerted onto the vane.
          </p>
          <p>
            This principle represents the basic mechanical process powering impulse turbines, such as Pelton wheels. On this website, we analyze how these forces scale under different target geometries and physical dynamics, focusing specifically on:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs md:text-sm font-medium text-brand-navy-800">
            <div className="flex items-center gap-2 bg-brand-navy-50/50 p-2.5 rounded border border-brand-navy-100">
              <span className="w-2 h-2 rounded-full bg-academic-accent"></span>
              Stationary Plates (Flat & Inclined)
            </div>
            <div className="flex items-center gap-2 bg-brand-navy-50/50 p-2.5 rounded border border-brand-navy-100">
              <span className="w-2 h-2 rounded-full bg-academic-accent"></span>
              Symmetric & Asymmetric Curved Vanes
            </div>
            <div className="flex items-center gap-2 bg-brand-navy-50/50 p-2.5 rounded border border-brand-navy-100">
              <span className="w-2 h-2 rounded-full bg-academic-accent"></span>
              Moving Vanes & Relative Velocity
            </div>
            <div className="flex items-center gap-2 bg-brand-navy-50/50 p-2.5 rounded border border-brand-navy-100">
              <span className="w-2 h-2 rounded-full bg-academic-accent"></span>
              Work Output & Hydraulic Efficiency
            </div>
          </div>
        </div>
      </section>

      {/* 3. Feature Cards Section */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <Subheading>Interactive Modules</Subheading>
          <Heading2 className="border-b-0 pb-0 text-center font-serif text-2xl md:text-3xl">Laboratory Learning Suite</Heading2>
          <BodyText className="text-brand-navy-600 text-sm md:text-base">
            Select a module below to begin studying fluid mechanics equations, vector shapes, or calculating impact forces.
          </BodyText>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: Theory */}
          <Card className="flex flex-col justify-between">
            <div>
              <CardHeader className="bg-brand-navy-50/30 flex items-center justify-between">
                <span className="font-serif text-base">Theory</span>
                <BookOpen className="w-5 h-5 text-academic-accent" />
              </CardHeader>
              <CardBody className="text-xs md:text-sm">
                Study the complete physics derivations, momentum laws, density relationships, and analytical force equations for various bucket angles.
              </CardBody>
            </div>
            <CardFooter className="bg-brand-navy-50/20">
              <Button variant="text" onClick={() => onNavigate('theory')} className="text-academic-accent font-semibold hover:text-academic-accent-hover text-xs">
                Explore Theory &rarr;
              </Button>
            </CardFooter>
          </Card>

          {/* Card 2: Diagrams */}
          <Card className="flex flex-col justify-between">
            <div>
              <CardHeader className="bg-brand-navy-50/30 flex items-center justify-between">
                <span className="font-serif text-base">Vector Diagrams</span>
                <ImageIcon className="w-5 h-5 text-academic-accent" />
              </CardHeader>
              <CardBody className="text-xs md:text-sm">
                Examine velocity triangles at the inlet and outlet of curved vanes. Learn how fluid deflection paths dictate vector components.
              </CardBody>
            </div>
            <CardFooter className="bg-brand-navy-50/20">
              <Button variant="text" onClick={() => onNavigate('diagrams')} className="text-academic-accent font-semibold hover:text-academic-accent-hover text-xs">
                Study Diagrams &rarr;
              </Button>
            </CardFooter>
          </Card>

          {/* Card 3: Calculator */}
          <Card className="flex flex-col justify-between">
            <div>
              <CardHeader className="bg-brand-navy-50/30 flex items-center justify-between">
                <span className="font-serif text-base">Calculator</span>
                <Calculator className="w-5 h-5 text-academic-accent" />
              </CardHeader>
              <CardBody className="text-xs md:text-sm">
                Input variables like nozzle diameter, fluid density, jet speed, and deflection angle to automatically solve for forces and power output.
              </CardBody>
            </div>
            <CardFooter className="bg-brand-navy-50/20">
              <Button variant="text" onClick={() => onNavigate('calculator')} className="text-academic-accent font-semibold hover:text-academic-accent-hover text-xs">
                Run Solver &rarr;
              </Button>
            </CardFooter>
          </Card>

          {/* Card 4: Solved Examples */}
          <Card className="flex flex-col justify-between">
            <div>
              <CardHeader className="bg-brand-navy-50/30 flex items-center justify-between">
                <span className="font-serif text-base">Examples</span>
                <FileText className="w-5 h-5 text-academic-accent" />
              </CardHeader>
              <CardBody className="text-xs md:text-sm">
                Walk through structured laboratory math problems. Review detailed calculations for mass flow rate and turbine blade efficiency.
              </CardBody>
            </div>
            <CardFooter className="bg-brand-navy-50/20">
              <Button variant="text" onClick={() => onNavigate('solved-examples')} className="text-academic-accent font-semibold hover:text-academic-accent-hover text-xs">
                Review Problems &rarr;
              </Button>
            </CardFooter>
          </Card>
        </div>
      </section>

      {/* 4. Key Learning Highlights Section */}
      <section className="bg-brand-navy-900 text-white rounded-2xl p-8 md:p-12 border border-brand-navy-950 shadow-inner relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,var(--color-brand-navy-800),transparent)] opacity-40"></div>
        <div className="relative max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <Subheading className="text-academic-accent">Academic Objectives</Subheading>
            <Heading2 className="border-b-0 pb-0 text-white text-center font-serif text-2xl md:text-3xl">Core Learning Milestones</Heading2>
            <p className="text-sm text-brand-navy-200 max-w-xl mx-auto font-sans font-light">
              By working through these laboratory sections, students will build a robust quantitative understanding of fluid machinery mechanics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            
            {/* Highlight 1 */}
            <div className="flex gap-4 items-start">
              <div className="p-2.5 rounded bg-white/5 border border-white/10 text-academic-accent">
                <Target className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <Heading5 className="text-white font-medium border-b-0 pb-0">Exerted Force Computation</Heading5>
                <p className="text-xs md:text-sm text-brand-navy-200 font-sans font-light leading-relaxed">
                  Understand how normal force scales from simple flat plates to inclined boundaries using momentum principles and flow rates.
                </p>
              </div>
            </div>

            {/* Highlight 2 */}
            <div className="flex gap-4 items-start">
              <div className="p-2.5 rounded bg-white/5 border border-white/10 text-academic-accent">
                <Compass className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <Heading5 className="text-white font-medium border-b-0 pb-0">Vane Geometry Influences</Heading5>
                <p className="text-xs md:text-sm text-brand-navy-200 font-sans font-light leading-relaxed">
                  Analyze deflection paths and learn why curved targets generate up to twice the momentum force of flat walls.
                </p>
              </div>
            </div>

            {/* Highlight 3 */}
            <div className="flex gap-4 items-start">
              <div className="p-2.5 rounded bg-white/5 border border-white/10 text-academic-accent">
                <Zap className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <Heading5 className="text-white font-medium border-b-0 pb-0">Relative Flow Dynamics</Heading5>
                <p className="text-xs md:text-sm text-brand-navy-200 font-sans font-light leading-relaxed">
                  Explore moving boundaries and calculate how target speed (<span className="font-mono text-xs">u</span>) reduces raw impact force but enables work extraction.
                </p>
              </div>
            </div>

            {/* Highlight 4 */}
            <div className="flex gap-4 items-start">
              <div className="p-2.5 rounded bg-white/5 border border-white/10 text-academic-accent">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <Heading5 className="text-white font-medium border-b-0 pb-0">Efficiency Optimization</Heading5>
                <p className="text-xs md:text-sm text-brand-navy-200 font-sans font-light leading-relaxed">
                  Derive optimal vane-to-jet speed ratios and compute kinetic extraction efficiency targets for impulse hydropower setups.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Quick Navigation / Roadmap Section */}
      <section className="space-y-8 max-w-4xl mx-auto">
        <div className="text-center space-y-2">
          <Subheading>Roadmap</Subheading>
          <Heading2 className="border-b-0 pb-0 text-center font-serif text-2xl md:text-3xl">How to Navigate This Guide</Heading2>
          <BodyText className="text-brand-navy-600 text-sm md:text-base">
            For maximum comprehension, we recommend moving through the modules in the following sequence:
          </BodyText>
        </div>

        {/* Roadmap Timeline Horizontal/Vertical Layout */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-4 relative">
          
          {/* Step 1 */}
          <div className="relative flex flex-col items-center text-center space-y-3 bg-white p-5 rounded-lg border border-brand-navy-200/60 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
            <div className="w-8 h-8 rounded-full bg-brand-navy-900 text-white font-mono text-sm font-semibold flex items-center justify-center border border-brand-navy-950 shadow-sm">
              1
            </div>
            <h5 className="font-serif text-sm font-semibold text-brand-navy-900">Review Theory</h5>
            <p className="text-xs text-brand-navy-500 font-sans">
              Establish foundational formulas and definitions of fluid momentum.
            </p>
          </div>

          {/* Step 2 */}
          <div className="relative flex flex-col items-center text-center space-y-3 bg-white p-5 rounded-lg border border-brand-navy-200/60 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
            <div className="w-8 h-8 rounded-full bg-brand-navy-900 text-white font-mono text-sm font-semibold flex items-center justify-center border border-brand-navy-950 shadow-sm">
              2
            </div>
            <h5 className="font-serif text-sm font-semibold text-brand-navy-900">Examine Vectors</h5>
            <p className="text-xs text-brand-navy-500 font-sans">
              Visualize deflection angles and velocity component triangles.
            </p>
          </div>

          {/* Step 3 */}
          <div className="relative flex flex-col items-center text-center space-y-3 bg-white p-5 rounded-lg border border-brand-navy-200/60 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
            <div className="w-8 h-8 rounded-full bg-brand-navy-900 text-white font-mono text-sm font-semibold flex items-center justify-center border border-brand-navy-950 shadow-sm">
              3
            </div>
            <h5 className="font-serif text-sm font-semibold text-brand-navy-900">Solve Parameters</h5>
            <p className="text-xs text-brand-navy-500 font-sans">
              Input physical metrics to calculate forces and system performance.
            </p>
          </div>

          {/* Step 4 */}
          <div className="relative flex flex-col items-center text-center space-y-3 bg-white p-5 rounded-lg border border-brand-navy-200/60 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
            <div className="w-8 h-8 rounded-full bg-brand-navy-900 text-white font-mono text-sm font-semibold flex items-center justify-center border border-brand-navy-950 shadow-sm">
              4
            </div>
            <h5 className="font-serif text-sm font-semibold text-brand-navy-900">Study Examples</h5>
            <p className="text-xs text-brand-navy-500 font-sans">
              Verify calculations using step-by-step resolved exercises.
            </p>
          </div>

        </div>
      </section>

      <Divider variant="academic" />

      {/* 6. Final Call-to-Action Section */}
      <section className="bg-white rounded-xl border border-brand-navy-200/60 overflow-hidden shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
        <div className="p-8 md:p-12 text-center space-y-6 max-w-2xl mx-auto">
          <Heading3 className="font-serif text-xl md:text-2xl font-medium text-brand-navy-950">
            Ready to Begin Analyzing Vane Physics?
          </Heading3>
          <p className="text-xs md:text-sm text-brand-navy-600 leading-relaxed font-sans font-light">
            Embark on your study of fluid mechanics. Learn to calculate thrust force, analyze momentum triangles, and optimize turbine nozzle discharge.
          </p>
          <div className="flex justify-center gap-4 pt-2">
            <Button 
              variant="primary" 
              onClick={() => onNavigate('theory')} 
              size="sm"
            >
              Start Theory derivation
            </Button>
            <Button 
              variant="secondary" 
              onClick={() => onNavigate('calculator')} 
              size="sm"
            >
              Try Force Solver
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
