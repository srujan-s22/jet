import React from 'react';
import { Heading1, Heading2, BodyText, Subheading, EquationText, Heading5 } from '../components/Typography';
import { Card, CardBody, CardHeader } from '../components/Card';
import { Divider } from '../components/Divider';

export const Theory: React.FC = () => {
  return (
    <div className="space-y-8 py-4">
      <div className="space-y-2">
        <Subheading>Theoretical Derivations</Subheading>
        <Heading1 className="font-serif">Impact of Jet Theory</Heading1>
        <BodyText className="text-brand-navy-600">
          Analyze the forces exerted by a fluid jet striking various target surfaces using momentum equations.
        </BodyText>
      </div>

      <Divider />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <section className="space-y-4">
            <Heading2 className="font-serif">The Impulse-Momentum Principle</Heading2>
            <BodyText>
              The force exerted by a fluid jet on a vane is governed by Newton's second law of motion and the impulse-momentum principle. It states that the impulse of a force acting on a fluid mass in a given interval of time is equal to the change of momentum of the fluid in that direction.
            </BodyText>
            <BodyText>
              Mathematically, the hydrodynamic force vector can be expressed as:
            </BodyText>
            
            <EquationText>
              F = ṁ × (V_inlet - V_outlet)
            </EquationText>

            <BodyText>
              Where <span className="font-mono text-sm font-semibold">ṁ</span> is the mass flow rate of the liquid jet (kg/s), computed from fluid density (<span className="font-mono text-sm font-semibold">ρ</span>), cross-sectional area (<span className="font-mono text-sm font-semibold">A</span>), and relative velocity (<span className="font-mono text-sm font-semibold">V</span>):
            </BodyText>

            <EquationText>
              ṁ = ρ × A × V
            </EquationText>
          </section>

          <section className="space-y-4">
            <Heading2 className="font-serif">Vane Classifications & Force Components</Heading2>
            <BodyText>
              Depending on the application (such as in Pelton turbines or steam turbines), targets are classified based on geometry and movement:
            </BodyText>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div className="border border-brand-navy-200/80 rounded-lg p-4 bg-white/50 hover:bg-white transition-colors duration-150 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-6 h-6 rounded-full bg-brand-navy-900 text-white flex items-center justify-center text-xs font-mono font-bold">1</span>
                  <Heading5 className="font-serif font-semibold text-brand-navy-950 text-base">Stationary Flat Plate</Heading5>
                </div>
                <p className="text-sm text-brand-navy-600 leading-relaxed pl-8">
                  The jet strikes the plate normally, reducing its axial velocity to zero. The normal force matches the full rate of momentum delivery.
                </p>
              </div>

              <div className="border border-brand-navy-200/80 rounded-lg p-4 bg-white/50 hover:bg-white transition-colors duration-150 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-6 h-6 rounded-full bg-brand-navy-900 text-white flex items-center justify-center text-xs font-mono font-bold">2</span>
                  <Heading5 className="font-serif font-semibold text-brand-navy-950 text-base">Inclined Flat Plate</Heading5>
                </div>
                <p className="text-sm text-brand-navy-600 leading-relaxed pl-8">
                  The plate is oriented at an angle. The normal hydrodynamic force is reduced relative to the perpendicular layout, proportional to the sine of the angle of inclination.
                </p>
              </div>

              <div className="border border-brand-navy-200/80 rounded-lg p-4 bg-white/50 hover:bg-white transition-colors duration-150 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-6 h-6 rounded-full bg-brand-navy-900 text-white flex items-center justify-center text-xs font-mono font-bold">3</span>
                  <Heading5 className="font-serif font-semibold text-brand-navy-950 text-base">Stationary Curved Vane</Heading5>
                </div>
                <p className="text-sm text-brand-navy-600 leading-relaxed pl-8">
                  The jet enters the vane tangentially and is smoothly deflected through a specific angle, resulting in a higher transfer of momentum and force.
                </p>
              </div>

              <div className="border border-brand-navy-200/80 rounded-lg p-4 bg-white/50 hover:bg-white transition-colors duration-150 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-6 h-6 rounded-full bg-brand-navy-900 text-white flex items-center justify-center text-xs font-mono font-bold">4</span>
                  <Heading5 className="font-serif font-semibold text-brand-navy-950 text-base">Moving Curved Vane</Heading5>
                </div>
                <p className="text-sm text-brand-navy-600 leading-relaxed pl-8">
                  The vane moves away from the nozzle, meaning the jet strikes it at a relative velocity. Useful for computing mechanical work, power output, and hydraulic efficiency.
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Sidebar / Quick Reference */}
        <div className="space-y-6">
          <Card variant="featured">
            <CardHeader className="text-sm font-sans font-semibold tracking-wide uppercase text-brand-navy-900 bg-brand-navy-50/50">
              Key Parameters
            </CardHeader>
            <CardBody className="space-y-4 text-sm">
              <div>
                <span className="font-semibold block text-brand-navy-900 font-mono">ρ (Density)</span>
                <span className="text-brand-navy-600">Density of water: ~1000 kg/m³</span>
              </div>
              <div>
                <span className="font-semibold block text-brand-navy-900 font-mono">A (Area of Jet)</span>
                <span className="text-brand-navy-600">Cross-sectional area: (π × d²) / 4</span>
              </div>
              <div>
                <span className="font-semibold block text-brand-navy-900 font-mono">V (Velocity)</span>
                <span className="text-brand-navy-600">Jet nozzle discharge speed (m/s)</span>
              </div>
              <div>
                <span className="font-semibold block text-brand-navy-900 font-mono">θ (Deflection Angle)</span>
                <span className="text-brand-navy-600">The total angle through which flow is turned</span>
              </div>
            </CardBody>
          </Card>

          <Card variant="accented">
            <CardBody className="text-xs space-y-2">
              <span className="font-semibold text-brand-navy-900 uppercase tracking-widest block text-[10px]">Academic Note</span>
              <p className="text-brand-navy-600">
                In Pelton wheels, curved buckets deflect fluid jets up to 165° to 170° (practically avoiding striking the incoming nozzle assembly) to maximize momentum transfer and achieve maximum power extraction.
              </p>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};
