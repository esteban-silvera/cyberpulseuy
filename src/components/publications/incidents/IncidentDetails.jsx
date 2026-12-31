import IncidentOverview from './IncidentOverview'
import IncidentTimeline from './IncidentTimeline'
import ImpactAnalysis from './ImpactAnalysis'
import IncidentFacts from './IncidentFacts'

function IncidentDetails({ publication }) {
  return (
    <>
      <IncidentOverview
        publication={publication}
      />

      <IncidentTimeline
        timeline={publication.timeline}
      />

      <ImpactAnalysis
        impact={publication.impact}
      />

      <IncidentFacts
        confirmedFacts={publication.confirmedFacts}
        unconfirmedInformation={publication.unconfirmedInformation}
      />
    </>
  )
}

export default IncidentDetails