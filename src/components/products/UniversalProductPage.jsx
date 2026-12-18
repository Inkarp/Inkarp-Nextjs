'use client';
import { Fragment } from 'react';
import StatsBar from './sections/StatsBar';
import TurnStats from './turn/TurnStats';
import { hasTurnModel } from './turn/turnModels';
import ProductInfoTabs from './sections/ProductInfoTabs';
import WorkflowStage from './sections/WorkflowStage';
import OrbitVisualizer from './sections/OrbitVisualizer';
import DistillationSimulator from './sections/DistillationSimulator';
import SolventCalculator from './sections/SolventCalculator';
import SuitabilityChecker from './sections/SuitabilityChecker';
import MetricCalculator from './sections/MetricCalculator';
import SolventGuide from './sections/SolventGuide';
import ConnectivityPlanner from './sections/ConnectivityPlanner';
import ChecklistGuide from './sections/ChecklistGuide';
import ROICalculator from './sections/ROICalculator';
import UnattendedHoursPlanner from './sections/UnattendedHoursPlanner';
import BenchSpacePlanner from './sections/BenchSpacePlanner';
import ServiceLifePlanner from './sections/ServiceLifePlanner';
import ApplicationsExplorer from './sections/ApplicationsExplorer';
import ConfigWizard from './sections/ConfigWizard';
import WorkflowScore from './sections/WorkflowScore';
import MethodComparison from './sections/MethodComparison';
import FitQuiz from './sections/FitQuiz';
import GlasswareGuide from './sections/GlasswareGuide';
import VacuumChillerPairing from './sections/VacuumChillerPairing';
import WhyLabsChoose from './sections/WhyLabsChoose';
import StandardsCerts from './sections/StandardsCerts';
import ServiceMap from './sections/ServiceMap';
import FAQSection from './sections/FAQSection';
import CoreFAQ from './preview/core/CoreFAQ';
import MirrorComparison from './preview/core/MirrorComparison';
import DemoBooking from './sections/DemoBooking';
import SupportStrip from './sections/SupportStrip';
import ProductMicrositeLayer from './ProductMicrositeLayer';
import ProductEngagementPopups from './ProductEngagementPopups';
import RecTag from '@/components/home/RecTag';


// `sectionOverrides` (previews only): a node to show in place of a section, by
// its key below ("stats" for the stats bar). The live pages pass none.
// `reviewedLayout` (data/products/reviewedLayout.js): no stats bar (the route
// shows the figures in the hero), a datasheet backdrop on Product information,
// shorter workflow steps, the method comparison as a mirror round a centre
// spine (MirrorComparison) and the FAQ with its heading on the left.
export default function UniversalProductPage({ product, workflowSection: providedWorkflow, workflowDiagram = null, hasCatalogue = false, sectionOverrides = null, reviewedLayout = false }) {
  if (!product) return null;

  const lf = product.longForm ?? {};

  // Pull data from longForm sections by a stable `key`, falling back to the
  // legacy eyebrow-text match for older product JSON that predates `key`.
  const findSection = (key, eyebrow) =>
    lf.sections?.find((s) => s.key === key || s.eyebrow === eyebrow);

  // The process cycle comes from the product workbook, keyed by slug. The route
  // is a server component and looks it up there — importing the whole workbook
  // here would ship every product's steps to every visitor's browser.
  const workflowSection = providedWorkflow ?? findSection('workflow', 'Evaporation workflow');
  const performanceSection = findSection('performance', 'Performance');
  const solventSection = findSection('solventGuide', 'Solvent setup guide');
  const roiSection = findSection('roi', 'ROI and payback');
  const benefitsSection = findSection('benefits', 'Benefits');
  const certsSection = findSection('certs', 'Quality and safety');
  const glasswareSection = findSection('glassware', 'Glassware guide');

  const plannerSections = product.planners ?? (product.connectivityPlanner ? [product.connectivityPlanner] : []);
  const productSections = [
    {
      key: 'product-info',
      node: <ProductInfoTabs datasheet={reviewedLayout} product={product} />,
    },
    workflowSection?.steps?.length > 0 && {
      key: 'workflow',
      node: <WorkflowStage compact={reviewedLayout} diagram={workflowDiagram} metrics={performanceSection?.metrics} section={workflowSection} />,
    },
    product.orbitVisualizer && {
      key: 'orbit-visualizer',
      node: <OrbitVisualizer data={product.orbitVisualizer} productName={product.name} />,
    },
    product.simulator && {
      key: 'distillation-simulator',
      node: <DistillationSimulator data={product.simulator} productName={product.name} />,
    },
    product.calculator && {
      key: 'solvent-calculator',
      node: <SolventCalculator calculatorData={product.calculator} simulatorData={product.simulator} productName={product.name} />,
    },
    product.suitability?.fields?.length > 0 && product.suitability?.results?.length > 0 && {
      key: 'suitability-checker',
      node: <SuitabilityChecker data={product.suitability} productName={product.name} />,
    },
    ...(product.metricCalculators ?? (product.metricCalculator ? [product.metricCalculator] : [])).map(
      (calc, index) => ({
        key: `metric-calculator-${calc.sectionId ?? index}`,
        node: <MetricCalculator data={calc} productName={product.name} />,
      })
    ),
    solventSection?.cards?.length > 0 && {
      key: 'solvent-guide',
      node: <SolventGuide data={solventSection} simulatorData={product.simulator} />,
    },
    product.readinessGuide?.items?.length > 0 && {
      key: 'readiness-guide',
      node: (
        <ChecklistGuide
          data={product.readinessGuide}
          productName={product.name}
          sectionId={product.readinessGuide.sectionId ?? 'readiness'}
        />
      ),
    },
    ...plannerSections.map((planner, index) => ({
      key: `planner-${planner.sectionId ?? index}`,
      node: <ConnectivityPlanner data={planner} productName={product.name} />,
    })),
    product.unattendedPlanner && {
      key: 'unattended-planner',
      node: <UnattendedHoursPlanner data={product.unattendedPlanner} productName={product.name} />,
    },
    product.benchPlanner && {
      key: 'bench-planner',
      node: <BenchSpacePlanner data={product.benchPlanner} productName={product.name} />,
    },
    product.serviceLifePlanner && {
      key: 'service-life-planner',
      node: <ServiceLifePlanner data={product.serviceLifePlanner} productName={product.name} />,
    },
    roiSection && {
      key: 'roi-calculator',
      node: <ROICalculator data={roiSection} productName={product.name} />,
    },
    product.applicationsExplorer && {
      key: 'applications-explorer',
      node: <ApplicationsExplorer data={product.applicationsExplorer} productName={product.name} />,
    },
    product.configWizard && {
      key: 'config-wizard',
      node: <ConfigWizard data={product.configWizard} productName={product.name} />,
    },
    product.workflowScore && {
      key: 'workflow-score',
      node: <WorkflowScore data={product.workflowScore} productName={product.name} />,
    },
    product.comparison && {
      key: 'method-comparison',
      node: reviewedLayout ? <MirrorComparison data={product.comparison} /> : <MethodComparison data={product.comparison} />,
    },
    product.quiz && {
      key: 'fit-quiz',
      node: <FitQuiz data={product.quiz} productName={product.name} />,
    },
    product.pairing && {
      key: 'vacuum-chiller-pairing',
      node: <VacuumChillerPairing data={product.pairing} />,
    },
    benefitsSection?.cards?.length > 0 && {
      key: 'benefits',
      node: <WhyLabsChoose cards={benefitsSection.cards} section={benefitsSection} productName={product.name} />,
    },
    certsSection?.cards?.length > 0 && !certsSection?.hideStandalone && {
      key: 'certs',
      node: <StandardsCerts cards={certsSection.cards} section={certsSection} productName={product.name} />,
    },
    product.serviceMap && {
      key: 'service-map',
      node: <ServiceMap data={product.serviceMap} />,
    },
    product.faqs?.length > 0 && {
      key: 'faq',
      node: reviewedLayout ? (
        <CoreFAQ faqs={product.faqs} intro={product.faqIntro} productName={product.name} title={product.faqTitle} />
      ) : (
        <FAQSection faqs={product.faqs} intro={product.faqIntro} productName={product.name} title={product.faqTitle} />
      ),
    },
    product.booking && {
      key: 'demo-booking',
      node: <DemoBooking data={product.booking} productName={product.name} />,
    },
  ].filter(Boolean);

  return (
    <div className="w-full">
      <ProductMicrositeLayer
        links={product.inPageNav ?? []}
        productName={product.name}
      />
      <ProductEngagementPopups hasCatalogue={hasCatalogue} productName={product.name} popups={product.popups} />

      {/* Stats bar: a 360° stage round a drawn model of the product where one is made (turn/turnModels.js), the same figures it would show */}
      {sectionOverrides?.stats ??
        (reviewedLayout ? null : hasTurnModel(product.slug) ? (
          <TurnStats
            intro={lf.statsIntro}
            model={product.slug}
            note={lf.statsNote}
            stats={lf.showAllStats ? lf.stats ?? product.stats ?? [] : (lf.stats ?? product.stats ?? []).slice(0, 4)}
            title={lf.statsTitle}
          />
        ) : (
          <StatsBar intro={lf.statsIntro} note={lf.statsNote} showAll={lf.showAllStats} stats={lf.stats ?? product.stats ?? []} title={lf.statsTitle} />
        ))}

      {productSections.map(({ key, node }) => (
        <Fragment key={key}>
          {sectionOverrides && key in sectionOverrides ? sectionOverrides[key] : node}
        </Fragment>
      ))}

      {/* CTA strip */}
      {lf.cta && (
        <section className="bg-parchment-alt px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <div className="mx-auto flex max-w-[1180px] flex-col gap-6 border border-line-light bg-white p-4 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <RecTag>{lf.cta.eyebrow}</RecTag>
              {lf.cta.lead && <p className="mb-2 text-sm leading-6 text-ink-soft">{lf.cta.lead}</p>}
              <h2 className="text-[26px] font-semibold tracking-tight text-ink sm:text-4xl">{lf.cta.title}</h2>
              {lf.cta.subheading && (
                <p className="mt-2 max-w-2xl text-sm font-semibold text-ink">{lf.cta.subheading}</p>
              )}
              <p className="mt-3 max-w-2xl text-sm leading-7 text-ink-soft">{lf.cta.description}</p>
              {/* Optional extra paragraphs, a short list and closing lines from a source document. */}
              {lf.cta.paragraphs?.map((paragraph, index) => (
                <p className="mt-2 max-w-2xl text-sm leading-7 text-ink-soft" key={index}>{paragraph}</p>
              ))}
              {lf.cta.items?.length > 0 && (
                <ul className="mt-2 max-w-2xl space-y-1">
                  {lf.cta.items.map((item) => (
                    <li className="flex gap-2 text-sm leading-6 text-ink-soft" key={item}>
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-red" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {lf.cta.closing?.map((paragraph, index) => (
                <p className="mt-2 max-w-2xl text-sm leading-7 text-ink-soft" key={index}>{paragraph}</p>
              ))}
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={lf.cta.href ?? '/contact-us'}
              className="inline-flex w-full items-center justify-center border border-rose-200 bg-rose-50 px-5 py-3.5 text-sm font-semibold text-rose-700 transition hover:bg-rose-100 sm:w-auto sm:px-6"
            >
              {lf.cta.label}
              <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            {lf.cta.secondaryLabel && (
              <a
                className="inline-flex w-full items-center justify-center border border-line-light bg-white px-5 py-3.5 text-sm font-semibold text-ink transition hover:border-rose-300 hover:text-rose-700 sm:w-auto sm:px-6"
                href={lf.cta.secondaryHref ?? '/contact-us'}
              >
                {lf.cta.secondaryLabel}
              </a>
            )}
            {lf.cta.tertiaryLabel && (
              <a
                className="inline-flex w-full items-center justify-center border border-line-light bg-white px-5 py-3.5 text-sm font-semibold text-ink transition hover:border-rose-300 hover:text-rose-700 sm:w-auto sm:px-6"
                href={lf.cta.tertiaryHref ?? '/contact-us'}
              >
                {lf.cta.tertiaryLabel}
              </a>
            )}
            </div>
          </div>
        </section>
      )}

      {/* Support strip */}
      {/* <SupportStrip productName={product.name} /> */}
    </div>
  );
}
