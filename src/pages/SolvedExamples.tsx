import React, { useState } from 'react';
import { Heading1, BodyText, Subheading } from '../components/Typography';
import { Card, CardBody, CardHeader } from '../components/Card';
import { Divider } from '../components/Divider';
import { BookOpen, ChevronRight, HelpCircle, Info, Check } from 'lucide-react';

interface GivenVar {
  label: string;
  value: string;
  symbol: string;
}

interface FormulaItem {
  label: string;
  equation: string;
}

interface SolutionStep {
  title: string;
  formula: string;
  substitution: string;
  result: string;
}

interface Example {
  id: string;
  title: string;
  type: string;
  category: string;
  statement: string;
  givens: GivenVar[];
  formulas: FormulaItem[];
  steps: SolutionStep[];
  results: { label: string; value: string; unit: string }[];
  interpretation: string;
  takeaway: string;
}

export const SolvedExamples: React.FC = () => {
  const [activeExampleId, setActiveExampleId] = useState<string>('ex-1');

  const examples: Example[] = [
    {
      id: 'ex-1',
      title: 'Impact Force on a Stationary Flat Plate',
      type: 'Stationary Vertical Plate',
      category: 'Standard Mechanics',
      statement: 'A jet of water 40 mm in diameter strikes a flat stationary vertical plate normally with a velocity of 20 m/s. Determine the force exerted by the jet on the plate, assuming the density of water is 1000 kg/m³.',
      givens: [
        { label: 'Jet Diameter', value: '40 mm (0.04 m)', symbol: 'd' },
        { label: 'Fluid Velocity', value: '20 m/s', symbol: 'V' },
        { label: 'Fluid Density', value: '1000 kg/m³', symbol: 'ρ' }
      ],
      formulas: [
        { label: 'Cross-Sectional Area of Jet', equation: 'A = (π × d²) / 4' },
        { label: 'Hydrodynamic Normal Force', equation: 'Fn = ρ × A × V²' }
      ],
      steps: [
        {
          title: 'Calculate Jet Cross-Sectional Area (A)',
          formula: 'A = (π × d²) / 4',
          substitution: 'A = (π × 0.04²) / 4 = (π × 0.0016) / 4',
          result: 'A = 1.2566 × 10⁻³ m²'
        },
        {
          title: 'Calculate Mass Flow Rate (ṁ)',
          formula: 'ṁ = ρ × A × V',
          substitution: 'ṁ = 1000 kg/m³ × 1.2566 × 10⁻³ m² × 20 m/s',
          result: 'ṁ = 25.13 kg/s'
        },
        {
          title: 'Calculate Hydrodynamic Normal Impact Force (Fn)',
          formula: 'Fn = ρ × A × V² = ṁ × V',
          substitution: 'Fn = 1000 kg/m³ × 1.2566 × 10⁻³ m² × (20 m/s)²',
          result: 'Fn = 502.65 N'
        }
      ],
      results: [
        { label: 'Jet Area', value: '1.257 × 10⁻³', unit: 'm²' },
        { label: 'Mass Flow Rate', value: '25.13', unit: 'kg/s' },
        { label: 'Normal Impact Force', value: '502.65', unit: 'N' }
      ],
      interpretation: 'Since the plate is completely stationary, no mechanical motion is induced by the jet collision (Vane speed u = 0 m/s). This implies that although a high static normal thrust of 502.65 N is maintained, the mechanical work done and power developed are zero (0 W). The kinetic energy of the water jet is dissipated entirely as heat and turbulent splash.',
      takeaway: 'Stationary plates represent pure momentum destruction. They generate maximum static thrust but extract zero mechanical energy, which is why actual hydraulic turbomachines utilize moving targets.'
    },
    {
      id: 'ex-2',
      title: 'Force Components on an Inclined Stationary Plate',
      type: 'Stationary Inclined Plate',
      category: 'Vector Resolution',
      statement: 'A jet of water of diameter 50 mm moving with a velocity of 24 m/s strikes a stationary flat plate inclined at an angle of 60° to the axis of the jet. Calculate the force normal to the plate, and the resolved force components in the direction of the jet and perpendicular to it.',
      givens: [
        { label: 'Jet Diameter', value: '50 mm (0.05 m)', symbol: 'd' },
        { label: 'Fluid Velocity', value: '24 m/s', symbol: 'V' },
        { label: 'Inclination Angle', value: '60 degrees', symbol: 'θ' },
        { label: 'Fluid Density', value: '1000 kg/m³', symbol: 'ρ' }
      ],
      formulas: [
        { label: 'Jet Area', equation: 'A = (π × d²) / 4' },
        { label: 'Force Normal to Plate', equation: 'Fn = ρ × A × V² × sin(θ)' },
        { label: 'Force in Direction of Jet', equation: 'Fx = Fn × sin(θ) = ρ × A × V² × sin²(θ)' },
        { label: 'Force Perpendicular to Jet', equation: 'Fy = Fn × cos(θ) = ρ × A × V² × sin(θ)cos(θ)' }
      ],
      steps: [
        {
          title: 'Calculate Jet Cross-Sectional Area (A)',
          formula: 'A = (π × d²) / 4',
          substitution: 'A = (π × 0.05²) / 4 = (π × 0.0025) / 4',
          result: 'A = 1.9635 × 10⁻³ m²'
        },
        {
          title: 'Calculate Mass Flow Rate (ṁ)',
          formula: 'ṁ = ρ × A × V',
          substitution: 'ṁ = 1000 kg/m³ × 1.9635 × 10⁻³ m² × 24 m/s',
          result: 'ṁ = 47.12 kg/s'
        },
        {
          title: 'Calculate Normal Force Perpendicular to Plate (Fn)',
          formula: 'Fn = ρ × A × V² × sin(θ)',
          substitution: 'Fn = 1000 kg/m³ × 1.9635 × 10⁻³ m² × (24 m/s)² × sin(60°)',
          result: 'Fn = 1130.97 × 0.8660 = 979.45 N'
        },
        {
          title: 'Resolve Force in Direction of Jet (Fx)',
          formula: 'Fx = Fn × sin(θ)',
          substitution: 'Fx = 979.45 N × sin(60°) = 979.45 N × 0.8660',
          result: 'Fx = 848.23 N'
        },
        {
          title: 'Resolve Force Perpendicular to Jet Axis (Fy)',
          formula: 'Fy = Fn × cos(θ)',
          substitution: 'Fy = 979.45 N × cos(60°) = 979.45 N × 0.5000',
          result: 'Fy = 489.73 N'
        }
      ],
      results: [
        { label: 'Normal Force (Fn)', value: '979.45', unit: 'N' },
        { label: 'Thrust along Jet (Fx)', value: '848.23', unit: 'N' },
        { label: 'Thrust perp to Jet (Fy)', value: '489.73', unit: 'N' }
      ],
      interpretation: 'Inclining the plate by 60° reduces the normal force Fn relative to a perpendicular impact (where θ = 90°). The force in the direction of the jet, Fx, is proportional to sin²(θ). Since sin²(60°) = 0.75, the axial force drops to exactly 75% of the normal force exerted on a perpendicular plate at the same velocity, showing the impact of angle on momentum conservation.',
      takeaway: 'Tilting flat plates divides the momentum change into orthogonal components. Perpendicular impacts (θ = 90°) maximize normal thrust, while flatter angles allow fluid to exit with minimal momentum loss along the normal axis.'
    },
    {
      id: 'ex-3',
      title: 'Power and Efficiency of a Moving Curved Vane',
      type: 'Moving Curved Vane',
      category: 'Energy Conversion',
      statement: 'A jet of water of diameter 50 mm strikes a curved vane at its center with a velocity of 30 m/s. The vane is moving with a velocity of 15 m/s in the direction of the jet. The jet is deflected through an angle of 120° by the vane. Find the force exerted by the jet in the direction of motion, work done per second (power developed), and the hydraulic efficiency of the vane.',
      givens: [
        { label: 'Jet Diameter', value: '50 mm (0.05 m)', symbol: 'd' },
        { label: 'Fluid Velocity', value: '30 m/s', symbol: 'V' },
        { label: 'Vane Velocity', value: '15 m/s', symbol: 'u' },
        { label: 'Jet Deflection Angle', value: '120 degrees', symbol: 'Deflection' },
        { label: 'Vane Outlet Angle', value: '180° - 120° = 60°', symbol: 'θ' },
        { label: 'Fluid Density', value: '1000 kg/m³', symbol: 'ρ' }
      ],
      formulas: [
        { label: 'Relative Velocity', equation: 'Vr = V - u' },
        { label: 'Mass Flow Striking Vane', equation: 'ṁ_strike = ρ × A × (V - u)' },
        { label: 'Force in Direction of Motion', equation: 'Fx = ρ × A × (V - u)² × (1 + cos(θ))' },
        { label: 'Power Developed (Work/sec)', equation: 'W = Fx × u' },
        { label: 'Hydraulic Efficiency', equation: 'η = [Work Done / KE_jet] = [2 × (V-u)² × (1+cos(θ)) × u] / V³' }
      ],
      steps: [
        {
          title: 'Calculate Jet Cross-Sectional Area (A)',
          formula: 'A = (π × d²) / 4',
          substitution: 'A = (π × 0.05²) / 4 = (π × 0.0025) / 4',
          result: 'A = 1.9635 × 10⁻³ m²'
        },
        {
          title: 'Calculate Relative Velocity (Vr)',
          formula: 'Vr = V - u',
          substitution: 'Vr = 30 m/s - 15 m/s',
          result: 'Vr = 15 m/s'
        },
        {
          title: 'Calculate Mass Flow rate striking the Vane (ṁ_strike)',
          formula: 'ṁ_strike = ρ × A × (V - u)',
          substitution: 'ṁ_strike = 1000 kg/m³ × 1.9635 × 10⁻³ m² × 15 m/s',
          result: 'ṁ_strike = 29.45 kg/s'
        },
        {
          title: 'Calculate Force in Vane Direction (Fx)',
          formula: 'Fx = ρ × A × (V - u)² × (1 + cos(θ))',
          substitution: 'Fx = 1000 kg/m³ × 1.9635 × 10⁻³ m² × (15 m/s)² × (1 + cos(60°)) = 441.78 N × (1 + 0.5)',
          result: 'Fx = 662.68 N'
        },
        {
          title: 'Calculate Power Developed (Work done per second)',
          formula: 'Power = Fx × u',
          substitution: 'Power = 662.68 N × 15 m/s',
          result: 'Power = 9940.20 W (9.94 kW)'
        },
        {
          title: 'Calculate Jet Inlet Kinetic Energy (KE)',
          formula: 'KE_jet = 0.5 × ρ × A × V³',
          substitution: 'KE_jet = 0.5 × 1000 kg/m³ × 1.9635 × 10⁻³ m² × (30 m/s)³',
          result: 'KE_jet = 26507.25 W (26.51 kW)'
        },
        {
          title: 'Calculate Hydraulic Vane Efficiency (η)',
          formula: 'η = (Power / KE_jet) × 100',
          substitution: 'η = (9940.20 W / 26507.25 W) × 100',
          result: 'η = 37.50%'
        }
      ],
      results: [
        { label: 'Thrust Force (Fx)', value: '662.68', unit: 'N' },
        { label: 'Power Developed', value: '9.94', unit: 'kW' },
        { label: 'Hydraulic Efficiency', value: '37.50', unit: '%' }
      ],
      interpretation: 'This problem demonstrates a moving curved bucket. The vane speed is set to half the jet velocity (u = V/2), which is the theoretical criterion for maximum efficiency in impulse turbines. By deflecting the jet through 120°, we achieve 37.5% efficiency. If we used a semi-circular bucket (deflection angle = 180°, θ = 0°), the efficiency would double to 75% under frictionless conditions.',
      takeaway: 'Curved buckets maximize efficiency by reversing the relative flow direction. Operating at u = V/2 ensures that the fluid exits with minimum absolute velocity, leaving maximum energy transferred to the runner.'
    }
  ];

  const activeExample = examples.find((ex) => ex.id === activeExampleId) || examples[0];

  return (
    <div className="space-y-8 py-4 fade-in">
      {/* Page Header */}
      <div className="space-y-2">
        <Subheading>Step-by-Step Solved Mechanics</Subheading>
        <Heading1 className="font-serif">Worked Numerical Examples</Heading1>
        <BodyText className="text-brand-navy-600 text-sm md:text-base max-w-3xl">
          Review worked solutions demonstrating momentum equations, vector resolutions, and energy conversion calculations.
        </BodyText>
      </div>

      <Divider />

      {/* Main Grid: Sidebar Selector + Solution Column */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Sidebar Selector (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <span className="font-sans text-xs font-bold text-brand-navy-500 uppercase tracking-widest block pl-1">Worked Exercises</span>
          <div className="flex flex-col gap-2.5">
            {examples.map((ex) => {
              const isActive = ex.id === activeExampleId;
              return (
                <button
                  key={ex.id}
                  onClick={() => setActiveExampleId(ex.id)}
                  className={`w-full text-left p-4 rounded-lg border transition-all duration-200 flex items-center justify-between ${
                    isActive
                      ? 'border-academic-accent bg-brand-navy-950 text-white shadow-md'
                      : 'border-brand-navy-200 bg-white hover:bg-brand-navy-50/50 hover:border-brand-navy-300 text-brand-navy-850'
                  }`}
                >
                  <div className="space-y-1">
                    <span className={`text-[10px] font-bold uppercase tracking-wider block ${isActive ? 'text-academic-accent' : 'text-brand-navy-500'}`}>
                      {ex.type}
                    </span>
                    <span className="font-serif text-sm font-medium leading-snug block">{ex.title}</span>
                  </div>
                  <ChevronRight className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-academic-accent' : 'text-brand-navy-400'}`} />
                </button>
              );
            })}
          </div>

          {/* Practice Question Prompt */}
          <Card variant="accented" className="mt-6">
            <CardBody className="space-y-3 p-4">
              <span className="font-semibold text-brand-navy-900 uppercase tracking-widest block text-[10px] flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5 text-academic-accent" />
                Unsolved Practice Question
              </span>
              <p className="text-xs text-brand-navy-600 leading-relaxed italic">
                "A jet of water 60 mm diameter having velocity of 25 m/s strikes normally on a stationary flat plate. Find the force exerted by the jet."
              </p>
              <div className="h-px bg-brand-navy-200/60 my-2"></div>
              <p className="text-[10px] text-brand-navy-400 leading-normal">
                <strong>Hint:</strong> Area A = 2.827 × 10⁻³ m². Exerted Force Fn = 1767 N. Check your steps using the analytical solver.
              </p>
            </CardBody>
          </Card>
        </div>

        {/* Worked Solution Column (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Section 1: Problem Statement */}
          <Card variant="featured">
            <CardHeader className="bg-brand-navy-50/50 flex justify-between items-center py-3">
              <span className="font-serif text-base text-brand-navy-950 font-semibold">{activeExample.title}</span>
              <span className="text-[10px] bg-brand-navy-100 text-brand-navy-800 font-bold px-2 py-0.5 rounded font-sans uppercase tracking-wider">
                {activeExample.category}
              </span>
            </CardHeader>
            <CardBody className="space-y-4 p-6">
              <div className="space-y-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-navy-500 block">Problem Statement</span>
                <BodyText className="text-brand-navy-850 italic leading-relaxed text-sm md:text-base font-medium">
                  "{activeExample.statement}"
                </BodyText>
              </div>

              {/* Given Data Sub-Table */}
              <div className="pt-2">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-navy-500 block mb-2">Given Parameters</span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {activeExample.givens.map((giv, idx) => (
                    <div key={idx} className="bg-brand-navy-50 border border-brand-navy-100 rounded px-3 py-2 text-xs">
                      <span className="text-brand-navy-400 font-sans block uppercase font-bold text-[9px] tracking-wider">{giv.label}</span>
                      <span className="font-mono text-brand-navy-900 font-semibold mt-0.5 block">
                        {giv.symbol} = {giv.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </CardBody>
          </Card>

          {/* Section 4: Final Highlights Dashboard */}
          <Card className="bg-brand-navy-950 text-white border-brand-navy-950 shadow-md">
            <CardHeader className="border-b border-white/10 text-white/95">
              <span className="font-serif text-sm font-bold flex items-center gap-1.5">
                <Check className="w-4 h-4 text-academic-accent" />
                Final Output Parameters
              </span>
            </CardHeader>
            <CardBody className="p-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {activeExample.results.map((res, idx) => (
                  <div key={idx} className="space-y-1">
                    <span className="text-[9px] font-bold text-white/50 uppercase tracking-widest block font-sans">{res.label}</span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-mono text-2xl font-bold text-academic-accent">{res.value}</span>
                      <span className="font-sans text-xs text-white/60">{res.unit}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>

          {/* Section 2: Formulas Used */}
          <Card>
            <CardHeader className="bg-brand-navy-50/30 py-3.5">
              <span className="font-serif text-sm font-bold text-brand-navy-900 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-academic-accent" />
                Governing Relations
              </span>
            </CardHeader>
            <CardBody className="p-4 grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {activeExample.formulas.map((form, idx) => (
                <div key={idx} className="bg-brand-navy-50/40 border border-brand-navy-200/50 rounded px-3.5 py-2.5 space-y-1.5">
                  <span className="text-[10px] font-bold text-brand-navy-500 uppercase tracking-widest block">{form.label}</span>
                  <div className="font-mono text-xs text-brand-navy-900 bg-white border border-brand-navy-150 rounded px-2.5 py-1.5 flex items-center justify-center">
                    {form.equation}
                  </div>
                </div>
              ))}
            </CardBody>
          </Card>

          {/* Section 3: Step by Step Derivation */}
          <div className="space-y-4">
            <span className="font-sans text-xs font-bold text-brand-navy-500 uppercase tracking-widest block pl-1">Mathematical Steps</span>
            <div className="space-y-4">
              {activeExample.steps.map((step, idx) => (
                <Card key={idx} className="border-l-4 border-l-brand-navy-900 shadow-sm">
                  <CardBody className="p-5 space-y-3">
                    <div className="flex gap-3 items-center">
                      <div className="w-5.5 h-5.5 rounded bg-brand-navy-950 flex items-center justify-center font-sans font-bold text-xs text-white">
                        {idx + 1}
                      </div>
                      <span className="font-serif font-bold text-brand-navy-900 text-sm md:text-base">{step.title}</span>
                    </div>

                    <div className="pl-8.5 grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-brand-navy-50/60 border border-brand-navy-100 px-3.5 py-2.5 rounded font-mono text-xs text-brand-navy-700">
                        <span className="text-[10px] uppercase font-bold text-brand-navy-400 tracking-wider block mb-1">Equation Used</span>
                        {step.formula}
                      </div>
                      <div className="bg-brand-navy-50/60 border border-brand-navy-100 px-3.5 py-2.5 rounded font-mono text-xs text-brand-navy-700">
                        <span className="text-[10px] uppercase font-bold text-brand-navy-400 tracking-wider block mb-1">Numerical Values</span>
                        {step.substitution}
                      </div>
                    </div>

                    <div className="pl-8.5 pt-1.5 flex justify-end">
                      <div className="bg-brand-navy-50 border border-brand-navy-100 rounded-lg px-3 py-1.5 font-mono text-xs font-semibold text-academic-accent">
                        Result: {step.result}
                      </div>
                    </div>
                  </CardBody>
                </Card>
              ))}
            </div>
          </div>

          {/* Section 5: Interpretation & Takeaway */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card variant="accented">
              <CardBody className="p-4 space-y-2 text-xs leading-relaxed">
                <span className="font-bold text-brand-navy-900 uppercase tracking-widest block text-[9px] flex items-center gap-1">
                  <Info className="w-3.5 h-3.5 text-academic-accent" /> Physical Interpretation
                </span>
                <p className="text-brand-navy-600 font-sans">{activeExample.interpretation}</p>
              </CardBody>
            </Card>

            <Card variant="accented">
              <CardBody className="p-4 space-y-2 text-xs leading-relaxed">
                <span className="font-bold text-brand-navy-900 uppercase tracking-widest block text-[9px] flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-academic-accent" /> Core Learning Takeaway
                </span>
                <p className="text-brand-navy-600 font-sans">{activeExample.takeaway}</p>
              </CardBody>
            </Card>
          </div>

        </div>

      </div>

    </div>
  );
};
