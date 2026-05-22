import React, { useState, useEffect } from 'react';
import { Heading1, BodyText, Subheading, Caption } from '../components/Typography';
import { Card, CardBody, CardHeader, CardFooter } from '../components/Card';
import { Button } from '../components/Button';
import { Divider } from '../components/Divider';
import { Info, RefreshCw, Play, Sparkles, BookOpen } from 'lucide-react';

type VaneType = 'stationary-vertical' | 'stationary-inclined' | 'moving-vertical' | 'moving-curved';

interface Step {
  title: string;
  equation: string;
  calculation: string;
  result: string;
}

interface ParserLog {
  type: 'info' | 'success' | 'warning';
  message: string;
}

export const Calculator: React.FC = () => {
  // Input parameters
  const [vaneType, setVaneType] = useState<VaneType>('stationary-vertical');
  const [diameter, setDiameter] = useState<string>('50'); // mm
  const [velocity, setVelocity] = useState<string>('20'); // m/s
  const [vaneVelocity, setVaneVelocity] = useState<string>('8'); // m/s
  const [angle, setAngle] = useState<string>('30'); // degrees (inclination or outlet)
  const [density, setDensity] = useState<string>('1000'); // kg/m³

  // Validation state
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Calculation outputs
  const [area, setArea] = useState<number | null>(null);
  const [massFlow, setMassFlow] = useState<number | null>(null);
  const [forceX, setForceX] = useState<number | null>(null);
  const [forceY, setForceY] = useState<number | null>(null);
  const [forceNormal, setForceNormal] = useState<number | null>(null);
  const [workDone, setWorkDone] = useState<number | null>(null);
  const [kineticEnergy, setKineticEnergy] = useState<number | null>(null);
  const [efficiency, setEfficiency] = useState<number | null>(null);
  const [steps, setSteps] = useState<Step[]>([]);

  // Question solver state
  const [questionText, setQuestionText] = useState<string>('');
  const [parserLogs, setParserLogs] = useState<ParserLog[]>([]);
  const [showLogs, setShowLogs] = useState<boolean>(false);

  // Trigger calculation when inputs or vaneType change
  useEffect(() => {
    runCalculation();
  }, [vaneType, diameter, velocity, vaneVelocity, angle, density]);

  const validateInputs = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    const d = parseFloat(diameter);
    if (isNaN(d) || d <= 0) {
      newErrors.diameter = 'Diameter must be a positive number';
    } else if (d > 1000) {
      newErrors.diameter = 'Diameter must be 1000 mm or less';
    }

    const V = parseFloat(velocity);
    if (isNaN(V) || V <= 0) {
      newErrors.velocity = 'Velocity must be a positive number';
    } else if (V > 1000) {
      newErrors.velocity = 'Velocity must be 1000 m/s or less';
    }

    const rho = parseFloat(density);
    if (isNaN(rho) || rho <= 0) {
      newErrors.density = 'Density must be a positive number';
    } else if (rho > 100000) {
      newErrors.density = 'Density must be 100,000 kg/m³ or less';
    }

    if (vaneType === 'moving-vertical' || vaneType === 'moving-curved') {
      const u = parseFloat(vaneVelocity);
      if (isNaN(u) || u < 0) {
        newErrors.vaneVelocity = 'Vane velocity must be greater than or equal to 0';
      } else if (u >= V) {
        newErrors.vaneVelocity = 'Vane velocity (u) must be less than jet velocity (V)';
      }
    }

    if (vaneType === 'stationary-inclined' || vaneType === 'moving-curved') {
      const a = parseFloat(angle);
      if (isNaN(a) || a <= 0 || a >= 180) {
        newErrors.angle = 'Angle must be between 0° and 180°';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const runCalculation = () => {
    if (!validateInputs()) {
      setArea(null);
      setMassFlow(null);
      setForceX(null);
      setForceY(null);
      setForceNormal(null);
      setWorkDone(null);
      setKineticEnergy(null);
      setEfficiency(null);
      setSteps([]);
      return;
    }

    const d_mm = parseFloat(diameter);
    const d_m = d_mm / 1000;
    const V = parseFloat(velocity);
    const rho = parseFloat(density);

    const A = (Math.PI * Math.pow(d_m, 2)) / 4;
    setArea(A);

    const calcSteps: Step[] = [];
    calcSteps.push({
      title: 'Calculate Jet Cross-Sectional Area (A)',
      equation: 'A = (π × d²) / 4',
      calculation: `A = (π × (${d_mm} mm / 1000)²) / 4 = (π × ${d_m.toFixed(4)}²) / 4`,
      result: `A = ${A.toExponential(5)} m²`
    });

    if (vaneType === 'stationary-vertical') {
      const m_dot = rho * A * V;
      const Fx = rho * A * Math.pow(V, 2);
      const Ke = 0.5 * m_dot * Math.pow(V, 2);

      setMassFlow(m_dot);
      setForceX(Fx);
      setForceNormal(Fx);
      setForceY(0);
      setWorkDone(0);
      setKineticEnergy(Ke);
      setEfficiency(0);

      calcSteps.push({
        title: 'Calculate Mass Flow Rate of Entering Jet (ṁ)',
        equation: 'ṁ = ρ × A × V',
        calculation: `ṁ = ${rho} kg/m³ × ${A.toExponential(4)} m² × ${V} m/s`,
        result: `ṁ = ${m_dot.toFixed(3)} kg/s`
      });

      calcSteps.push({
        title: 'Calculate Normal Impact Force (Fx)',
        equation: 'Fx = ρ × A × V² = ṁ × V',
        calculation: `Fx = ${rho} kg/m³ × ${A.toExponential(4)} m² × (${V} m/s)²`,
        result: `Fx = ${Fx.toFixed(2)} N`
      });

      calcSteps.push({
        title: 'Calculate Mechanical Work Done and Efficiency',
        equation: 'Work Done = Fx × u,  Efficiency (η) = (Work Done / KE_jet)',
        calculation: 'Since plate is stationary, Vane Velocity u = 0. Work Done = Fx × 0. η = 0.',
        result: 'Work Done = 0 W,  η = 0%'
      });

    } else if (vaneType === 'stationary-inclined') {
      const theta_deg = parseFloat(angle);
      const theta_rad = (theta_deg * Math.PI) / 180;
      const m_dot = rho * A * V;
      const Fn = rho * A * Math.pow(V, 2) * Math.sin(theta_rad);
      const Fx = Fn * Math.sin(theta_rad);
      const Fy = Fn * Math.cos(theta_rad);
      const Ke = 0.5 * m_dot * Math.pow(V, 2);

      setMassFlow(m_dot);
      setForceNormal(Fn);
      setForceX(Fx);
      setForceY(Fy);
      setWorkDone(0);
      setKineticEnergy(Ke);
      setEfficiency(0);

      calcSteps.push({
        title: 'Calculate Mass Flow Rate of Entering Jet (ṁ)',
        equation: 'ṁ = ρ × A × V',
        calculation: `ṁ = ${rho} kg/m³ × ${A.toExponential(4)} m² × ${V} m/s`,
        result: `ṁ = ${m_dot.toFixed(3)} kg/s`
      });

      calcSteps.push({
        title: 'Calculate Normal Force Perpendicular to Plate (Fn)',
        equation: 'Fn = ρ × A × V² × sin(θ)',
        calculation: `Fn = ${rho} kg/m³ × ${A.toExponential(4)} m² × (${V} m/s)² × sin(${theta_deg}°)`,
        result: `Fn = ${Fn.toFixed(2)} N`
      });

      calcSteps.push({
        title: 'Resolve Force in Direction of Jet (Fx)',
        equation: 'Fx = Fn × sin(θ) = ρ × A × V² × sin²(θ)',
        calculation: `Fx = ${Fn.toFixed(2)} N × sin(${theta_deg}°)`,
        result: `Fx = ${Fx.toFixed(2)} N`
      });

      calcSteps.push({
        title: 'Resolve Force Perpendicular to Jet Axis (Fy)',
        equation: 'Fy = Fn × md.cos(θ) = ρ × A × V² × sin(θ)cos(θ)',
        calculation: `Fy = ${Fn.toFixed(2)} N × cos(${theta_deg}°)`,
        result: `Fy = ${Fy.toFixed(2)} N`
      });

      calcSteps.push({
        title: 'Calculate Work Done & Efficiency',
        equation: 'Work Done = Fx × u = 0 (Stationary target)',
        calculation: 'Plate is stationary (u = 0). Hydraulic efficiency is zero.',
        result: 'Work Done = 0 W,  η = 0%'
      });

    } else if (vaneType === 'moving-vertical') {
      const u = parseFloat(vaneVelocity);
      const m_dot_inlet = rho * A * V;
      const m_dot_strike = rho * A * (V - u);
      const Fx = rho * A * Math.pow(V - u, 2);
      const W = Fx * u;
      const Ke = 0.5 * m_dot_inlet * Math.pow(V, 2);
      const eff = (W / Ke) * 100;

      setMassFlow(m_dot_strike);
      setForceX(Fx);
      setForceNormal(Fx);
      setForceY(0);
      setWorkDone(W);
      setKineticEnergy(Ke);
      setEfficiency(eff);

      calcSteps.push({
        title: 'Calculate Mass Flow Rate Striking the Moving Plate (ṁ_strike)',
        equation: 'ṁ_strike = ρ × A × (V - u)',
        calculation: `ṁ_strike = ${rho} kg/m³ × ${A.toExponential(4)} m² × (${V} - ${u}) m/s`,
        result: `ṁ_strike = ${m_dot_strike.toFixed(3)} kg/s`
      });

      calcSteps.push({
        title: 'Calculate Impact Force on Moving Vane (Fx)',
        equation: 'Fx = ρ × A × (V - u)² = ṁ_strike × (V - u)',
        calculation: `Fx = ${rho} kg/m³ × ${A.toExponential(4)} m² × (${V - u} m/s)²`,
        result: `Fx = ${Fx.toFixed(2)} N`
      });

      calcSteps.push({
        title: 'Calculate Mechanical Work Done per Second (Power Developed)',
        equation: 'Work Done = Fx × u',
        calculation: `Work Done = ${Fx.toFixed(2)} N × ${u} m/s`,
        result: `Work Done = ${W.toFixed(2)} W`
      });

      calcSteps.push({
        title: 'Calculate Kinetic Energy of Incoming Jet (KE)',
        equation: 'KE_jet = 0.5 × ρ × A × V³',
        calculation: `KE_jet = 0.5 × ${rho} kg/m³ × ${A.toExponential(4)} m² × (${V} m/s)³`,
        result: `KE_jet = ${Ke.toFixed(2)} W`
      });

      calcSteps.push({
        title: 'Calculate Hydraulic Vane Efficiency (η)',
        equation: 'η = (Work Done / KE_jet) × 100 = 2 × (V-u)² × u / V³',
        calculation: `η = (${W.toFixed(2)} W / ${Ke.toFixed(2)} W) × 100`,
        result: `η = ${eff.toFixed(2)}%`
      });

    } else if (vaneType === 'moving-curved') {
      const u = parseFloat(vaneVelocity);
      const theta_deg = parseFloat(angle); // Vane angle at outlet
      const theta_rad = (theta_deg * Math.PI) / 180;
      
      const m_dot_inlet = rho * A * V;
      const m_dot_strike = rho * A * (V - u);
      
      // Force Fx = ρ A (V-u)² (1 + cos θ)
      const Fx = rho * A * Math.pow(V - u, 2) * (1 + Math.cos(theta_rad));
      const W = Fx * u;
      const Ke = 0.5 * m_dot_inlet * Math.pow(V, 2);
      const eff = (W / Ke) * 100;

      setMassFlow(m_dot_strike);
      setForceX(Fx);
      setForceNormal(Fx); // Normal reference
      setForceY(0);
      setWorkDone(W);
      setKineticEnergy(Ke);
      setEfficiency(eff);

      calcSteps.push({
        title: 'Calculate Mass Flow Rate Striking the Moving Vane (ṁ_strike)',
        equation: 'ṁ_strike = ρ × A × (V - u)',
        calculation: `ṁ_strike = ${rho} kg/m³ × ${A.toExponential(4)} m² × (${V} - ${u}) m/s`,
        result: `ṁ_strike = ${m_dot_strike.toFixed(3)} kg/s`
      });

      calcSteps.push({
        title: 'Calculate Relative Velocity (Vr)',
        equation: 'Vr = V - u',
        calculation: `Vr = ${V} m/s - ${u} m/s`,
        result: `Vr = ${(V - u).toFixed(2)} m/s`
      });

      calcSteps.push({
        title: 'Calculate Force in Direction of Vane Motion (Fx)',
        equation: 'Fx = ρ × A × (V - u)² × (1 + cos(θ_outlet))',
        calculation: `Fx = ${rho} kg/m³ × ${A.toExponential(4)} m² × (${(V - u).toFixed(2)} m/s)² × (1 + cos(${theta_deg}°))`,
        result: `Fx = ${Fx.toFixed(2)} N`
      });

      calcSteps.push({
        title: 'Calculate Mechanical Power Developed (Work Done)',
        equation: 'Power = Fx × u',
        calculation: `Power = ${Fx.toFixed(2)} N × ${u} m/s`,
        result: `Power = ${W.toFixed(2)} W`
      });

      calcSteps.push({
        title: 'Calculate Inlet Kinetic Energy (KE)',
        equation: 'KE_jet = 0.5 × ρ × A × V³',
        calculation: `KE_jet = 0.5 × ${rho} kg/m³ × ${A.toExponential(4)} m² × (${V} m/s)³`,
        result: `KE_jet = ${Ke.toFixed(2)} W`
      });

      calcSteps.push({
        title: 'Calculate Vane Efficiency (η)',
        equation: 'η = (Power / KE_jet) × 100',
        calculation: `η = (${W.toFixed(2)} W / ${Ke.toFixed(2)} W) × 100`,
        result: `η = ${eff.toFixed(2)}%`
      });
    }

    setSteps(calcSteps);
  };

  const handleParseQuestion = () => {
    if (!questionText.trim()) return;

    const log: ParserLog[] = [];
    const cleanText = questionText.toLowerCase();

    log.push({ type: 'info', message: 'Analyzing physics problem text...' });

    // 1. Identify Case Type
    let detectedType: VaneType = 'stationary-vertical';
    if (cleanText.includes('inclined') || cleanText.includes('angle of inclination') || cleanText.includes('inclination angle') || cleanText.includes('inclined plate') || cleanText.includes('inclined flat')) {
      detectedType = 'stationary-inclined';
      log.push({ type: 'success', message: 'Classified: Stationary Inclined Flat Plate' });
    } else if (cleanText.includes('curved') || cleanText.includes('bucket') || cleanText.includes('vane angle') || cleanText.includes('semi-circular') || cleanText.includes('deflected through') || cleanText.includes('deflection angle')) {
      detectedType = 'moving-curved';
      log.push({ type: 'success', message: 'Classified: Moving Curved Vane (Bucket)' });
    } else if (cleanText.includes('moving') || cleanText.includes('vane velocity') || cleanText.includes('velocity of vane') || cleanText.includes('vane moves') || cleanText.includes('plate moves') || cleanText.includes('moving plate')) {
      detectedType = 'moving-vertical';
      log.push({ type: 'success', message: 'Classified: Moving Vertical Flat Vane' });
    } else {
      detectedType = 'stationary-vertical';
      log.push({ type: 'info', message: 'Classified: Stationary Vertical Flat Vane (Default)' });
    }

    // 2. Parse Jet Diameter
    let parsedDiameter = '';
    // Regex matches numbers followed by mm/cm/m near diameter or dia or jet
    const diaMatch = questionText.match(/(\d+(?:\.\d+)?)\s*(mm|cm|m|meter|meters)\s*(?:in\s*)?diameter/i) || 
                     questionText.match(/diameter\s*(?:of|is)?\s*(\d+(?:\.\d+)?)\s*(mm|cm|m|meter|meters)/i) ||
                     questionText.match(/jet\s*(?:of\s*water)?\s*(?:is)?\s*(\d+(?:\.\d+)?)\s*(mm|cm|m)/i);

    if (diaMatch) {
      const val = parseFloat(diaMatch[1]);
      const unit = diaMatch[2].toLowerCase();
      if (unit.startsWith('mm')) {
        parsedDiameter = val.toString();
      } else if (unit.startsWith('cm')) {
        parsedDiameter = (val * 10).toString();
      } else if (unit.startsWith('m')) {
        parsedDiameter = (val * 1000).toString();
      }
      log.push({ type: 'success', message: `Extracted Jet Diameter: ${parsedDiameter} mm` });
    } else {
      log.push({ type: 'warning', message: 'Jet diameter not found in text. Defaulting to 50 mm.' });
      parsedDiameter = '50';
    }

    // 3. Parse Fluid Velocity (V)
    let parsedVelocity = '';
    const velMatch = questionText.match(/(?:velocity|speed)(?:\s*(?:of|is|with))?\s*(\d+(?:\.\d+)?)\s*(m\/s|m\/sec|meters per second|meters\/sec)/i) ||
                     questionText.match(/(\d+(?:\.\d+)?)\s*(m\/s|m\/sec)\s*(?:velocity|speed)/i) ||
                     questionText.match(/moving\s*with\s*(?:a\s*velocity\s*of\s*)?(\d+(?:\.\d+)?)\s*(m\/s|m\/sec)/i);
    
    if (velMatch) {
      parsedVelocity = velMatch[1];
      log.push({ type: 'success', message: `Extracted Fluid Velocity (V): ${parsedVelocity} m/s` });
    } else {
      log.push({ type: 'warning', message: 'Fluid velocity V not found in text. Defaulting to 20 m/s.' });
      parsedVelocity = '20';
    }

    // 4. Parse Vane Velocity (u)
    let parsedVaneVelocity = '8';
    if (detectedType === 'moving-vertical' || detectedType === 'moving-curved') {
      const vaneVelMatch = questionText.match(/(?:vane|plate|bucket)\s*(?:velocity|speed|moving)(?:\s*(?:of|is|at))?\s*(\d+(?:\.\d+)?)\s*(m\/s|m\/sec)/i) ||
                           questionText.match(/(?:velocity|speed)\s*of\s*(?:the\s*)?(?:vane|plate|bucket)(?:\s*(?:is))?\s*(\d+(?:\.\d+)?)\s*(m\/s|m\/sec)/i) ||
                           questionText.match(/(?:moving|moves)\s*with\s*(?:a\s*velocity\s*of\s*)?(\d+(?:\.\d+)?)\s*(m\/s|m\/sec)/i);
      
      if (vaneVelMatch) {
        parsedVaneVelocity = vaneVelMatch[1];
        log.push({ type: 'success', message: `Extracted Vane Velocity (u): ${parsedVaneVelocity} m/s` });
      } else {
        log.push({ type: 'warning', message: 'Vane velocity u not found in text. Defaulting to 8 m/s.' });
        parsedVaneVelocity = '8';
      }

      // Validate u >= V condition
      const uVal = parseFloat(parsedVaneVelocity);
      const vVal = parseFloat(parsedVelocity);
      if (!isNaN(uVal) && !isNaN(vVal) && uVal >= vVal) {
        const correctedU = (vVal / 2).toFixed(1);
        log.push({
          type: 'warning',
          message: `Boundary violation: Vane velocity u (${uVal} m/s) cannot exceed or equal jet velocity V (${vVal} m/s). Automatically corrected u to V/2 = ${correctedU} m/s.`
        });
        parsedVaneVelocity = correctedU;
      }
    }

    // 5. Parse Angle
    let parsedAngle = '30';
    if (detectedType === 'stationary-inclined' || detectedType === 'moving-curved') {
      const angleMatch = questionText.match(/angle(?:\s*(?:of|at|at\s*outlet|inclination))?\s*(?:is)?\s*(\d+(?:\.\d+)?)\s*(?:degree|degrees|deg|°)?/i) ||
                         questionText.match(/inclined\s*at\s*(?:an\s*angle\s*of\s*)?(\d+(?:\.\d+)?)\s*(?:degree|degrees|deg|°)?/i) ||
                         questionText.match(/deflected\s*(?:through|by)?\s*(?:an\s*angle\s*of\s*)?(\d+(?:\.\d+)?)\s*(?:degree|degrees|deg|°)?/i);

      if (angleMatch) {
        const val = parseFloat(angleMatch[1]);
        if (detectedType === 'moving-curved' && cleanText.includes('deflected through') && val > 90) {
          const beta = 180 - val;
          parsedAngle = beta.toString();
          log.push({ type: 'success', message: `Detected Deflection Angle: ${val}° -> Resolved Vane Exit Angle: ${beta}°` });
        } else {
          parsedAngle = val.toString();
          log.push({ type: 'success', message: `Extracted Angle (θ): ${parsedAngle}°` });
        }
      } else {
        const defaultVal = detectedType === 'stationary-inclined' ? '60' : '30';
        log.push({ type: 'warning', message: `Angle not found in text. Defaulting to ${defaultVal}°.` });
        parsedAngle = defaultVal;
      }
    }

    // 6. Parse Density
    let parsedDensity = '1000';
    const densityMatch = questionText.match(/density(?:\s*(?:of\s*water|fluid))?\s*(?:is)?\s*(\d+(?:\.\d+)?)/i);
    if (densityMatch) {
      parsedDensity = densityMatch[1];
      log.push({ type: 'success', message: `Extracted Fluid Density: ${parsedDensity} kg/m³` });
    }

    // Apply values to inputs
    setVaneType(detectedType);
    setDiameter(parsedDiameter);
    setVelocity(parsedVelocity);
    setVaneVelocity(parsedVaneVelocity);
    setAngle(parsedAngle);
    setDensity(parsedDensity);
    setParserLogs(log);
    setShowLogs(true);
  };

  const loadSample = () => {
    if (vaneType === 'stationary-vertical') {
      setDiameter('40');
      setVelocity('20');
      setDensity('1000');
    } else if (vaneType === 'stationary-inclined') {
      setDiameter('50');
      setVelocity('15');
      setAngle('60');
      setDensity('1000');
    } else if (vaneType === 'moving-vertical') {
      setDiameter('50');
      setVelocity('20');
      setVaneVelocity('8');
      setDensity('1000');
    } else if (vaneType === 'moving-curved') {
      setDiameter('50');
      setVelocity('25');
      setVaneVelocity('12');
      setAngle('30');
      setDensity('1000');
    }
    setErrors({});
  };

  const loadPresetQuestion = (index: number) => {
    const presets = [
      "A water jet of 40 mm diameter strikes a flat stationary vertical plate normally at a velocity of 20 m/s. Compute the normal force exerted on the plate, assuming fluid density is 1000.",
      "Calculate the forces Fn and Fx exerted on a flat plate inclined at an angle of 60 degrees to a jet of 50 mm diameter discharging water with a velocity of 15 m/s.",
      "A jet of water 50 mm in diameter strikes a flat plate moving with velocity 8 m/s in the direction of the jet. The jet speed is 20 m/s. Find the force, work done, and efficiency.",
      "A curved vane is moving with a velocity of 12 m/s. A jet of water 50 mm diameter strikes it at 25 m/s. If the vane angle at outlet is 30 degrees, compute the force in the direction of motion, power developed, and hydraulic efficiency."
    ];
    setQuestionText(presets[index]);
  };

  return (
    <div className="space-y-8 py-4 fade-in">
      {/* Page Header */}
      <div className="space-y-2">
        <Subheading>Analytical Physics Solver</Subheading>
        <Heading1 className="font-serif">Calculator & Guided Solver</Heading1>
        <BodyText className="text-brand-navy-600 text-sm md:text-base max-w-3xl">
          Input your fluid mechanics parameters or paste textbook questions below. Review intermediate derivation stages, mass-momentum computations, and mechanical efficiency ratings.
        </BodyText>
      </div>

      <Divider />

      {/* Main Grid: Direct children with order classes for mobile interleaving */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* 1. Configuration Panel (Inputs) */}
        <div className="lg:col-span-8 order-1">
          <Card>
            <CardHeader className="bg-brand-navy-50/30">
              <span className="font-serif text-base text-brand-navy-950 flex items-center gap-2">
                <RefreshCw className="w-4.5 h-4.5 text-academic-accent animate-spin-slow" />
                Vane Configuration Select
              </span>
            </CardHeader>
            <CardBody className="p-0">
              <div className="grid grid-cols-2 md:grid-cols-4 border-b border-brand-navy-100">
                <button
                  onClick={() => setVaneType('stationary-vertical')}
                  className={`px-4 py-3 text-xs font-sans font-medium transition-colors border-b-2 ${
                    vaneType === 'stationary-vertical'
                      ? 'border-academic-accent text-academic-accent bg-brand-navy-50/20 font-semibold'
                      : 'border-transparent text-brand-navy-600 hover:text-brand-navy-900 hover:bg-brand-navy-50/10'
                  }`}
                >
                  Stationary Vertical
                </button>
                <button
                  onClick={() => setVaneType('stationary-inclined')}
                  className={`px-4 py-3 text-xs font-sans font-medium transition-colors border-b-2 ${
                    vaneType === 'stationary-inclined'
                      ? 'border-academic-accent text-academic-accent bg-brand-navy-50/20 font-semibold'
                      : 'border-transparent text-brand-navy-600 hover:text-brand-navy-900 hover:bg-brand-navy-50/10'
                  }`}
                >
                  Stationary Inclined
                </button>
                <button
                  onClick={() => setVaneType('moving-vertical')}
                  className={`px-4 py-3 text-xs font-sans font-medium transition-colors border-b-2 ${
                    vaneType === 'moving-vertical'
                      ? 'border-academic-accent text-academic-accent bg-brand-navy-50/20 font-semibold'
                      : 'border-transparent text-brand-navy-600 hover:text-brand-navy-900 hover:bg-brand-navy-50/10'
                  }`}
                >
                  Moving Vertical
                </button>
                <button
                  onClick={() => setVaneType('moving-curved')}
                  className={`px-4 py-3 text-xs font-sans font-medium transition-colors border-b-2 ${
                    vaneType === 'moving-curved'
                      ? 'border-academic-accent text-academic-accent bg-brand-navy-50/20 font-semibold'
                      : 'border-transparent text-brand-navy-600 hover:text-brand-navy-900 hover:bg-brand-navy-50/10'
                  }`}
                >
                  Moving Curved Vane
                </button>
              </div>

              {/* Dynamic Form Parameter Inputs */}
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-5">
                
                {/* Parameter 1: Jet Diameter */}
                <div className="space-y-1.5">
                  <label htmlFor="input-diameter" className="text-xs font-bold uppercase tracking-wider text-brand-navy-800 flex items-center justify-between">
                    <span>Jet Diameter (d)</span>
                    <span className="text-[10px] text-brand-navy-400 font-mono font-normal">mm</span>
                  </label>
                  <input
                    id="input-diameter"
                    type="number"
                    value={diameter}
                    onChange={(e) => setDiameter(e.target.value)}
                    placeholder="e.g. 50"
                    className={`w-full bg-white border rounded-lg px-3.5 py-2 text-sm font-mono focus:outline-none focus:ring-1 focus:ring-academic-accent focus:border-academic-accent ${
                      errors.diameter ? 'border-red-400' : 'border-brand-navy-200'
                    }`}
                  />
                  {errors.diameter && <p className="text-xs text-red-500 font-sans mt-0.5">{errors.diameter}</p>}
                </div>

                {/* Parameter 2: Jet Velocity */}
                <div className="space-y-1.5">
                  <label htmlFor="input-velocity" className="text-xs font-bold uppercase tracking-wider text-brand-navy-800 flex items-center justify-between">
                    <span>Jet Velocity (V)</span>
                    <span className="text-[10px] text-brand-navy-400 font-mono font-normal">m/s</span>
                  </label>
                  <input
                    id="input-velocity"
                    type="number"
                    value={velocity}
                    onChange={(e) => setVelocity(e.target.value)}
                    placeholder="e.g. 20"
                    className={`w-full bg-white border rounded-lg px-3.5 py-2 text-sm font-mono focus:outline-none focus:ring-1 focus:ring-academic-accent focus:border-academic-accent ${
                      errors.velocity ? 'border-red-400' : 'border-brand-navy-200'
                    }`}
                  />
                  {errors.velocity && <p className="text-xs text-red-500 font-sans mt-0.5">{errors.velocity}</p>}
                </div>

                {/* Parameter 3: Vane Velocity (Moving cases only) */}
                {(vaneType === 'moving-vertical' || vaneType === 'moving-curved') && (
                  <div className="space-y-1.5">
                    <label htmlFor="input-vane-velocity" className="text-xs font-bold uppercase tracking-wider text-brand-navy-800 flex items-center justify-between">
                      <span>Vane Velocity (u)</span>
                      <span className="text-[10px] text-brand-navy-400 font-mono font-normal">m/s</span>
                    </label>
                    <input
                      id="input-vane-velocity"
                      type="number"
                      value={vaneVelocity}
                      onChange={(e) => setVaneVelocity(e.target.value)}
                      placeholder="e.g. 8"
                      className={`w-full bg-white border rounded-lg px-3.5 py-2 text-sm font-mono focus:outline-none focus:ring-1 focus:ring-academic-accent focus:border-academic-accent ${
                        errors.vaneVelocity ? 'border-red-400' : 'border-brand-navy-200'
                      }`}
                    />
                    {errors.vaneVelocity && <p className="text-xs text-red-500 font-sans mt-0.5">{errors.vaneVelocity}</p>}
                  </div>
                )}

                {/* Parameter 4: Angle (Inclined or Curved Exit) */}
                {(vaneType === 'stationary-inclined' || vaneType === 'moving-curved') && (
                  <div className="space-y-1.5">
                    <label htmlFor="input-angle" className="text-xs font-bold uppercase tracking-wider text-brand-navy-800 flex items-center justify-between">
                      <span>{vaneType === 'stationary-inclined' ? 'Inclination Angle (θ)' : 'Vane Exit Angle (θ)'}</span>
                      <span className="text-[10px] text-brand-navy-400 font-mono font-normal">degrees (°)</span>
                    </label>
                    <input
                      id="input-angle"
                      type="number"
                      value={angle}
                      onChange={(e) => setAngle(e.target.value)}
                      placeholder={vaneType === 'stationary-inclined' ? 'e.g. 60' : 'e.g. 30'}
                      className={`w-full bg-white border rounded-lg px-3.5 py-2 text-sm font-mono focus:outline-none focus:ring-1 focus:ring-academic-accent focus:border-academic-accent ${
                        errors.angle ? 'border-red-400' : 'border-brand-navy-200'
                      }`}
                    />
                    {errors.angle && <p className="text-xs text-red-500 font-sans mt-0.5">{errors.angle}</p>}
                  </div>
                )}

                {/* Parameter 5: Density */}
                <div className="space-y-1.5">
                  <label htmlFor="input-density" className="text-xs font-bold uppercase tracking-wider text-brand-navy-800 flex items-center justify-between">
                    <span>Fluid Density (ρ)</span>
                    <span className="text-[10px] text-brand-navy-400 font-mono font-normal">kg/m³</span>
                  </label>
                  <input
                    id="input-density"
                    type="number"
                    value={density}
                    onChange={(e) => setDensity(e.target.value)}
                    placeholder="1000"
                    className={`w-full bg-white border rounded-lg px-3.5 py-2 text-sm font-mono focus:outline-none focus:ring-1 focus:ring-academic-accent focus:border-academic-accent ${
                      errors.density ? 'border-red-400' : 'border-brand-navy-200'
                    }`}
                  />
                  {errors.density && <p className="text-xs text-red-500 font-sans mt-0.5">{errors.density}</p>}
                </div>

              </div>
            </CardBody>
            <CardFooter className="bg-brand-navy-50/20 flex justify-between items-center">
              <span className="text-brand-navy-500 font-sans text-xs flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-academic-accent" />
                Change values to trigger instant computing.
              </span>
              <Button variant="secondary" size="sm" onClick={loadSample}>
                Load Preset Sample
              </Button>
            </CardFooter>
          </Card>
        </div>

        {/* 2. Results Summary Dashboard */}
        <div className="lg:col-span-4 order-2">
          <Card className="bg-brand-navy-950 text-white border-brand-navy-950 shadow-md">
            <CardHeader className="border-b border-white/10 text-white/90">
              <span className="font-serif text-base font-semibold">Analytical Results</span>
            </CardHeader>
            <CardBody className="space-y-6 p-6">
              
              {/* Stat 1: Force Fx */}
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-white/50 uppercase tracking-widest block font-sans">
                  {vaneType === 'stationary-inclined' ? 'Normal Force Fn' : 'Jet Force Fx'}
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-2xl md:text-3xl font-bold text-academic-accent">
                    {forceX !== null ? forceX.toFixed(2) : '--'}
                  </span>
                  <span className="font-sans text-xs text-white/60">Newtons (N)</span>
                </div>
              </div>

              {/* Stat 2: Horizontal Component Fx (Inclined only) */}
              {vaneType === 'stationary-inclined' && (
                <div className="space-y-1 border-t border-white/5 pt-4">
                  <span className="text-[10px] font-bold text-white/50 uppercase tracking-widest block font-sans">Horizontal Force Fx</span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-xl md:text-2xl font-semibold text-white/90">
                      {forceX !== null ? forceX.toFixed(2) : '--'}
                    </span>
                    <span className="font-sans text-xs text-white/60">N</span>
                  </div>
                </div>
              )}

              {/* Stat 3: Vertical Component Fy (Inclined only) */}
              {vaneType === 'stationary-inclined' && (
                <div className="space-y-1 border-t border-white/5 pt-4">
                  <span className="text-[10px] font-bold text-white/50 uppercase tracking-widest block font-sans">Vertical Force Fy</span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-xl md:text-2xl font-semibold text-white/90">
                      {forceY !== null ? forceY.toFixed(2) : '--'}
                    </span>
                    <span className="font-sans text-xs text-white/60">N</span>
                  </div>
                </div>
              )}

              {/* Stat 4: Work Done / Power (Moving cases only) */}
              {(vaneType === 'moving-vertical' || vaneType === 'moving-curved') && (
                <div className="space-y-1 border-t border-white/5 pt-4">
                  <span className="text-[10px] font-bold text-white/50 uppercase tracking-widest block font-sans">Power Developed (W)</span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-2xl md:text-3xl font-bold text-academic-accent">
                      {workDone !== null ? workDone.toFixed(2) : '--'}
                    </span>
                    <span className="font-sans text-xs text-white/60">Watts (W)</span>
                  </div>
                  {workDone !== null && workDone > 1000 && (
                    <Caption className="text-white/40 text-[10px] block mt-0.5">
                      = {(workDone / 1000).toFixed(3)} kW
                    </Caption>
                  )}
                </div>
              )}

              {/* Stat 5: Vane Efficiency (Moving cases only) */}
              {(vaneType === 'moving-vertical' || vaneType === 'moving-curved') && (
                <div className="space-y-1 border-t border-white/5 pt-4">
                  <span className="text-[10px] font-bold text-white/50 uppercase tracking-widest block font-sans">Hydraulic Efficiency</span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-2xl md:text-3xl font-bold text-academic-accent">
                      {efficiency !== null ? `${efficiency.toFixed(2)}%` : '--'}
                    </span>
                  </div>
                </div>
              )}

              {/* Stat 6: Mass Flow rate */}
              <div className="space-y-1 border-t border-white/5 pt-4">
                <span className="text-[10px] font-bold text-white/50 uppercase tracking-widest block font-sans">
                  {vaneType.startsWith('moving') ? 'Mass Flow Striking (ṁ)' : 'Mass Flow Rate (ṁ)'}
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-lg font-semibold text-white/90">
                    {massFlow !== null ? massFlow.toFixed(3) : '--'}
                  </span>
                  <span className="font-sans text-xs text-white/50">kg/s</span>
                </div>
              </div>

              {/* Stat 7: Jet Area */}
              <div className="space-y-1 border-t border-white/5 pt-4">
                <span className="text-[10px] font-bold text-white/50 uppercase tracking-widest block font-sans">
                  Jet Cross-Sectional Area (A)
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-lg font-semibold text-white/90">
                    {area !== null ? area.toExponential(4) : '--'}
                  </span>
                  <span className="font-sans text-xs text-white/50">m²</span>
                </div>
              </div>

              {/* Stat 8: Inlet Kinetic Energy */}
              <div className="space-y-1 border-t border-white/5 pt-4">
                <span className="text-[10px] font-bold text-white/50 uppercase tracking-widest block font-sans">
                  Inlet Kinetic Energy
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-lg font-semibold text-white/90">
                    {kineticEnergy !== null ? kineticEnergy.toFixed(2) : '--'}
                  </span>
                  <span className="font-sans text-xs text-white/50">W</span>
                </div>
              </div>

              {/* Stat 9: Normal Force Fn Reference */}
              {forceNormal !== null && vaneType !== 'stationary-vertical' && vaneType !== 'moving-vertical' && (
                <div className="space-y-1 border-t border-white/5 pt-4">
                  <span className="text-[10px] font-bold text-white/50 uppercase tracking-widest block font-sans">Normal Force Fn</span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-lg font-semibold text-white/90">
                      {forceNormal.toFixed(2)}
                    </span>
                    <span className="font-sans text-xs text-white/50">N</span>
                  </div>
                </div>
              )}

            </CardBody>
          </Card>
        </div>

        {/* 3. Steps Breakdown Section (Step-by-Step) */}
        <div className="lg:col-span-8 order-3">
          {steps.length > 0 && (
            <Card className="border-t-2 border-t-academic-accent">
              <CardHeader className="bg-brand-navy-50/20">
                <span className="font-serif text-base text-brand-navy-950 flex items-center gap-2">
                  <BookOpen className="w-4.5 h-4.5 text-academic-accent" />
                  Step-by-Step Analytical Derivation
                </span>
              </CardHeader>
              <CardBody className="p-0">
                <div className="divide-y divide-brand-navy-100/60">
                  {steps.map((step, idx) => (
                    <div key={idx} className="p-6 space-y-3">
                      <div className="flex gap-3 items-center">
                        <div className="w-6 h-6 rounded bg-brand-navy-100 flex items-center justify-center font-sans font-bold text-xs text-brand-navy-900 border border-brand-navy-200">
                          {idx + 1}
                        </div>
                        <span className="font-serif font-semibold text-sm md:text-base text-brand-navy-900">{step.title}</span>
                      </div>

                      <div className="pl-9 space-y-2.5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="bg-brand-navy-50/60 border border-brand-navy-100 px-3.5 py-2.5 rounded-lg font-mono text-xs text-brand-navy-700">
                            <span className="text-[10px] uppercase font-bold text-brand-navy-400 tracking-wider block mb-1">Equation Used</span>
                            {step.equation}
                          </div>
                          <div className="bg-brand-navy-50/60 border border-brand-navy-100 px-3.5 py-2.5 rounded-lg font-mono text-xs text-brand-navy-700">
                            <span className="text-[10px] uppercase font-bold text-brand-navy-400 tracking-wider block mb-1">Substitution</span>
                            {step.calculation}
                          </div>
                        </div>

                        <div className="bg-white border border-brand-navy-200/80 px-4 py-2.5 rounded-lg flex items-center justify-between text-xs md:text-sm">
                          <span className="font-semibold text-brand-navy-800">Result:</span>
                          <span className="font-mono font-bold text-academic-accent">{step.result}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>
          )}
        </div>

        {/* 4. Active Formula Reference Box */}
        <div className="lg:col-span-4 order-5">
          <Card variant="accented">
            <CardBody className="space-y-3 p-5">
              <span className="font-semibold text-brand-navy-900 uppercase tracking-widest block text-[10px] flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-academic-accent" />
                Active Math Formula Reference
              </span>
              <div className="space-y-4 pt-1 font-sans text-xs text-brand-navy-700">
                
                {vaneType === 'stationary-vertical' && (
                  <>
                    <div>
                      <span className="font-bold block text-brand-navy-900 font-mono">1. Area of Jet (A)</span>
                      <span className="text-brand-navy-600 block mt-0.5">A = (πd²) / 4</span>
                    </div>
                    <div className="border-t border-brand-navy-200/50 pt-2.5">
                      <span className="font-bold block text-brand-navy-900 font-mono">2. Force on Vane (Fx)</span>
                      <span className="text-brand-navy-600 block mt-0.5">Fx = ρ × A × V²</span>
                    </div>
                  </>
                )}

                {vaneType === 'stationary-inclined' && (
                  <>
                    <div>
                      <span className="font-bold block text-brand-navy-900 font-mono">1. Normal Force (Fn)</span>
                      <span className="text-brand-navy-600 block mt-0.5">Fn = ρ × A × V² × sin(θ)</span>
                    </div>
                    <div className="border-t border-brand-navy-200/50 pt-2.5">
                      <span className="font-bold block text-brand-navy-900 font-mono">2. Jet Axis Force (Fx)</span>
                      <span className="text-brand-navy-600 block mt-0.5">Fx = Fn × sin(θ) = ρ × A × V² × sin²(θ)</span>
                    </div>
                    <div className="border-t border-brand-navy-200/50 pt-2.5">
                      <span className="font-bold block text-brand-navy-900 font-mono">3. Perpendicular Force (Fy)</span>
                      <span className="text-brand-navy-600 block mt-0.5">Fy = Fn × cos(θ) = ρ × A × V² × sin(θ)cos(θ)</span>
                    </div>
                  </>
                )}

                {vaneType === 'moving-vertical' && (
                  <>
                    <div>
                      <span className="font-bold block text-brand-navy-900 font-mono">1. Force Exerted (Fx)</span>
                      <span className="text-brand-navy-600 block mt-0.5">Fx = ρ × A × (V - u)²</span>
                    </div>
                    <div className="border-t border-brand-navy-200/50 pt-2.5">
                      <span className="font-bold block text-brand-navy-900 font-mono">2. Work Done per Second (W)</span>
                      <span className="text-brand-navy-600 block mt-0.5">W = Fx × u = ρ × A × (V - u)² × u</span>
                    </div>
                    <div className="border-t border-brand-navy-200/50 pt-2.5">
                      <span className="font-bold block text-brand-navy-900 font-mono">3. Hydraulic Efficiency (η)</span>
                      <span className="text-brand-navy-600 block mt-0.5">η = [2 × (V - u)² × u] / V³</span>
                    </div>
                  </>
                )}

                {vaneType === 'moving-curved' && (
                  <>
                    <div>
                      <span className="font-bold block text-brand-navy-900 font-mono">1. Force Exerted (Fx)</span>
                      <span className="text-brand-navy-600 block mt-0.5">Fx = ρ × A × (V - u)² × (1 + cos(θ))</span>
                    </div>
                    <div className="border-t border-brand-navy-200/50 pt-2.5">
                      <span className="font-bold block text-brand-navy-900 font-mono">2. Mechanical Power (W)</span>
                      <span className="text-brand-navy-600 block mt-0.5">W = Fx × u = ρ × A × (V - u)² × (1 + cos(θ)) × u</span>
                    </div>
                    <div className="border-t border-brand-navy-200/50 pt-2.5">
                      <span className="font-bold block text-brand-navy-900 font-mono">3. Hydraulic Efficiency (η)</span>
                      <span className="text-brand-navy-600 block mt-0.5">η = [2 × (V - u)² × (1 + cos(θ)) × u] / V³</span>
                    </div>
                  </>
                )}

              </div>
            </CardBody>
          </Card>
        </div>

        {/* 5. Question Solver Mode */}
        <div className="lg:col-span-8 order-4">
          <Card variant="featured">
            <CardHeader className="bg-brand-navy-50/30">
              <span className="font-serif text-base text-brand-navy-950 flex items-center gap-2">
                <Sparkles className="w-4.5 h-4.5 text-academic-accent" />
                Question Solver Parser
              </span>
            </CardHeader>
            <CardBody className="space-y-4">
              <p className="text-xs text-brand-navy-600 leading-relaxed">
                Paste a physics problem statement from a textbook or exam below. The parser uses client-side pattern matching to extract constants, units, and vane target structures to solve the problem step-by-step.
              </p>
              
              <div className="space-y-1">
                <label htmlFor="question-solver-textarea" className="visually-hidden">
                  Describe the fluid jet impact problem in natural language
                </label>
                <textarea
                  id="question-solver-textarea"
                  value={questionText}
                  onChange={(e) => setQuestionText(e.target.value)}
                  placeholder="Paste problem here. E.g., 'A jet of water 50 mm in diameter strikes a stationary flat plate normally with a velocity of 20 m/s. Find the force exerted...'"
                  className="w-full h-24 bg-white border border-brand-navy-200 rounded-lg px-3.5 py-2.5 text-sm font-sans focus:outline-none focus:ring-1 focus:ring-academic-accent focus:border-academic-accent leading-relaxed"
                />
              </div>

              {/* Sample Problem Chips */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-brand-navy-500 uppercase tracking-widest block">Quick Example Templates:</span>
                <div className="flex flex-wrap gap-2">
                  <button onClick={() => loadPresetQuestion(0)} className="text-[11px] bg-brand-navy-100/50 hover:bg-brand-navy-100 text-brand-navy-800 px-2.5 py-1 rounded font-sans transition-colors">
                    1. Stationary Vertical
                  </button>
                  <button onClick={() => loadPresetQuestion(1)} className="text-[11px] bg-brand-navy-100/50 hover:bg-brand-navy-100 text-brand-navy-800 px-2.5 py-1 rounded font-sans transition-colors">
                    2. Stationary Inclined
                  </button>
                  <button onClick={() => loadPresetQuestion(2)} className="text-[11px] bg-brand-navy-100/50 hover:bg-brand-navy-100 text-brand-navy-800 px-2.5 py-1 rounded font-sans transition-colors">
                    3. Moving Vertical
                  </button>
                  <button onClick={() => loadPresetQuestion(3)} className="text-[11px] bg-brand-navy-100/50 hover:bg-brand-navy-100 text-brand-navy-800 px-2.5 py-1 rounded font-sans transition-colors">
                    4. Moving Curved
                  </button>
                </div>
              </div>

              {/* Parser Action Button */}
              <div className="flex justify-between items-center pt-2">
                <button
                  onClick={() => setShowLogs(!showLogs)}
                  className="text-xs font-sans text-brand-navy-600 hover:text-brand-navy-950 flex items-center gap-1.5 transition-colors"
                >
                  <Info className="w-3.5 h-3.5 text-academic-accent" />
                  {showLogs ? 'Hide Parser Logs' : 'Show Parser Logs'}
                </button>
                <Button variant="primary" size="md" onClick={handleParseQuestion} className="gap-2">
                  <Play className="w-3.5 h-3.5" /> Parse & Solve
                </Button>
              </div>

              {/* Parser Logs Console (Sleek Academic Terminal Style) */}
              {showLogs && parserLogs.length > 0 && (
                <div className="border border-brand-navy-900 rounded-lg bg-brand-navy-950 p-4 space-y-2.5 mt-3 shadow-inner">
                  <div className="flex items-center justify-between border-b border-brand-navy-800 pb-2">
                    <span className="font-mono font-bold text-brand-navy-400 uppercase tracking-wider text-[10px]">Parser Analysis Console</span>
                    <div className="flex gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-green-500/80"></span>
                    </div>
                  </div>
                  <div className="text-xs space-y-2 font-mono">
                    {parserLogs.map((log, idx) => (
                      <div key={idx} className="flex gap-2 items-start leading-relaxed">
                        <span className="text-brand-navy-500 select-none">&gt;</span>
                        <span className={
                          log.type === 'success' 
                            ? 'text-emerald-400' 
                            : log.type === 'warning' 
                              ? 'text-amber-400 font-medium' 
                              : 'text-brand-navy-200'
                        }>
                          {log.message}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardBody>
          </Card>
        </div>

        {/* 6. Quick Academic Guide Card */}
        <div className="lg:col-span-4 order-6">
          <Card>
            <CardHeader className="bg-brand-navy-50/50">
              <span className="font-serif text-sm text-brand-navy-950 font-bold">Academic Guide</span>
            </CardHeader>
            <CardBody className="text-xs text-brand-navy-600 space-y-2 leading-relaxed">
              <p>
                <strong>Important:</strong> All force values computed assume smooth, frictionless target profiles. Practically:
              </p>
              <ul className="list-disc pl-4 space-y-1.5">
                <li>Vane outlet angle is often written as β.</li>
                <li>In Pelton wheel analysis, maximum work done and theoretical efficiency occurs when the vane speed u is exactly half of the jet speed V (u = V / 2).</li>
                <li>Frictional losses reduce exit relative velocity such that Vr₂ = k × Vr₁, where k &lt; 1.</li>
              </ul>
            </CardBody>
          </Card>
        </div>

      </div>

    </div>
  );
};
