import HeroSection from '../HeroSection'

export default function HeroSectionExample() {
  return (
    <HeroSection
      onReportIssue={() => console.log('Report issue clicked')}
      onLearnMore={() => console.log('Learn more clicked')}
    />
  )
}