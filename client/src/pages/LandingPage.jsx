import { SlateWorkspace } from '../templates/notion-workspace'

export function LandingPage() {
  return (
    <SlateWorkspace
      eyebrow="Your agent is onboarded"
      headlineBefore="Welcome "
      headlineAccent="Boss"
      headlineAfter="."
      subtitle="Your agent is onboarded and ready in Slate Workspace — turning your team's knowledge into the structured context it needs."
      primaryCta="Get Slate free"
      secondaryCta="Request a demo"
    />
  )
}
